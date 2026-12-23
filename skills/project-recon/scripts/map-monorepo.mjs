import fs from 'node:fs';
import path from 'node:path';

const SCHEMA_VERSION = 1;
const DEFAULT_MAX_DEPTH = 4;
const MIN_MAX_DEPTH = 1;
const MAX_MAX_DEPTH = 8;
const MAX_ENTRIES = 10000;
const MAX_MANIFESTS = 250;
const MAX_MANIFEST_BYTES = 256 * 1024;
const MAX_LABEL_LENGTH = 200;
const MAX_WORKSPACE_PATTERNS = 100;

const LOCKFILE_MANAGERS = new Map([
  ['pnpm-lock.yaml', 'pnpm'],
  ['package-lock.json', 'npm'],
  ['yarn.lock', 'yarn'],
  ['bun.lock', 'bun'],
  ['bun.lockb', 'bun'],
  ['composer.lock', 'composer'],
  ['Cargo.lock', 'cargo'],
]);

const MANIFEST_FILES = new Set([
  'package.json',
  'composer.json',
  'Cargo.toml',
  'pnpm-workspace.yaml',
]);

const NOISE_DIRS = new Set([
  '.git',
  '.next',
  '.nuxt',
  '.turbo',
  '.venv',
  'node_modules',
  'vendor',
  'target',
  'dist',
  'build',
  'coverage',
  'cache',
  'out',
  'output',
  'outputs',
  'tmp',
  'temp',
]);

const NODE_DEP_SECTIONS = [
  'dependencies',
  'devDependencies',
  'peerDependencies',
  'optionalDependencies',
];

const NODE_RUNNERS = new Set(['vitest', 'jest', 'playwright']);
const PHP_RUNNERS = new Set(['pest', 'phpunit']);

const CONFIG_RULES = [
  { kind: 'tsconfig', test: (name) => /^tsconfig(?:\.[A-Za-z0-9_-]+)?\.json$/.test(name) },
  { kind: 'vite', test: (name) => /^vite\.config\.(?:js|mjs|cjs|ts|mts|cts)$/.test(name) },
  { kind: 'vitest', test: (name) => /^vitest\.(?:config|workspace)\.(?:js|mjs|cjs|ts|mts|cts)$/.test(name) },
  { kind: 'jest', test: (name) => /^jest\.config\.(?:js|mjs|cjs|ts|mts|cts|json)$/.test(name) },
  { kind: 'playwright', test: (name) => /^playwright\.config\.(?:js|mjs|cjs|ts|mts|cts)$/.test(name) },
  { kind: 'vue', test: (name) => /^vue\.config\.(?:js|mjs|cjs|ts)$/.test(name) },
  { kind: 'phpunit', test: (name) => name === 'phpunit.xml' || name === 'phpunit.xml.dist' },
  { kind: 'artisan', test: (name) => name === 'artisan' },
];

const HELP_TEXT = `Usage: node map-monorepo.mjs [--root <dir>] [--json] [--max-depth N] [--help]

Statically map a repository or monorepo without executing project code,
installing dependencies, fetching the network, or writing files.

Options:
  --root <dir>     Repository root to scan (default: current working directory)
  --json           Emit stable JSON instead of Markdown
  --max-depth N    Directory depth bound from 1 to 8 (default: 4)
  --help           Show this help
`;

class CliError extends Error {}
class RootError extends Error {}

function compareStrings(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function sanitizeLabel(value, maxLength = MAX_LABEL_LENGTH) {
  if (typeof value !== 'string') return '';
  const cleaned = value
    .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g, ' ')
    .replace(/`/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength)}...`;
}

function sanitizeRelativePath(relPath) {
  if (relPath === '.') return '.';
  const safe = relPath
    .split('/')
    .map((part) => sanitizeLabel(part, 120) || '?')
    .join('/');
  return safe || '.';
}

function sortedUnique(values) {
  return [...new Set(values)].sort(compareStrings);
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function sortedKeys(value) {
  return isPlainObject(value) ? Object.keys(value).sort(compareStrings) : [];
}

function joinRelative(relDir, name) {
  return relDir === '.' ? name : `${relDir}/${name}`;
}

function mdCode(value) {
  const safe = sanitizeLabel(String(value), 300);
  return `\`${safe}\``;
}

function formatCodeList(items) {
  if (!items || items.length === 0) return 'none';
  return items.map((item) => mdCode(item)).join(', ');
}

function isHiddenOrNoiseDir(name) {
  return name.startsWith('.') || NOISE_DIRS.has(name);
}

function readBoundedUtf8(absPath, maxBytes) {
  let fd;
  try {
    fd = fs.openSync(absPath, 'r');
    const stat = fs.fstatSync(fd);
    if (!stat.isFile()) return { ok: false, reason: 'not-file' };
    if (stat.size > maxBytes) return { ok: false, reason: 'too-large' };
    const buffer = Buffer.allocUnsafe(Math.min(stat.size, maxBytes));
    let offset = 0;
    while (offset < buffer.length) {
      const bytesRead = fs.readSync(fd, buffer, offset, buffer.length - offset, offset);
      if (bytesRead <= 0) break;
      offset += bytesRead;
    }
    return { ok: true, text: buffer.subarray(0, offset).toString('utf8') };
  } catch {
    return { ok: false, reason: 'read-error' };
  } finally {
    if (fd !== undefined) {
      try {
        fs.closeSync(fd);
      } catch {
        // Read-only scan; ignore close failure.
      }
    }
  }
}

function addWarning(state, message) {
  state.warnings.add(sanitizeLabel(message, 500));
}

function addWorkspaceHint(state, sourceRel, rawPatterns) {
  const patterns = [];
  for (const raw of rawPatterns) {
    if (typeof raw !== 'string') continue;
    const safe = sanitizeLabel(raw, 200);
    if (!safe) continue;
    patterns.push(safe);
    if (patterns.length >= MAX_WORKSPACE_PATTERNS) break;
  }
  if (patterns.length === 0) return;
  if (rawPatterns.length > MAX_WORKSPACE_PATTERNS) {
    state.truncated = true;
    addWarning(state, `workspace pattern limit reached; list truncated: ${sanitizeRelativePath(sourceRel)}`);
  }
  state.workspaceHints.push({ source: sanitizeRelativePath(sourceRel), patterns });
}

function parseJsonObject(text) {
  try {
    const value = JSON.parse(text.replace(/^\uFEFF/, ''));
    if (!isPlainObject(value)) return { ok: false };
    return { ok: true, value };
  } catch {
    return { ok: false };
  }
}

function parseBasicTomlStringAt(s, startIndex) {
  if (s[startIndex] !== '"') return null;
  let out = '';
  let i = startIndex + 1;
  const escapes = {
    b: '\b',
    t: '\t',
    n: '\n',
    f: '\f',
    r: '\r',
    '"': '"',
    '\\': '\\',
  };
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"') return { value: out, next: i + 1 };
    if (ch === '\n' || ch === '\r') return null;
    if (ch === '\\') {
      if (i + 1 >= s.length) return null;
      const esc = s[i + 1];
      if (esc in escapes) {
        out += escapes[esc];
        i += 2;
        continue;
      }
      if (esc === 'u' || esc === 'U') {
        const length = esc === 'u' ? 4 : 8;
        const hex = s.slice(i + 2, i + 2 + length);
        if (hex.length !== length || !/^[0-9a-fA-F]+$/.test(hex)) return null;
        try {
          out += String.fromCodePoint(parseInt(hex, 16));
        } catch {
          return null;
        }
        i += 2 + length;
        continue;
      }
      return null;
    }
    out += ch;
    i += 1;
  }
  return null;
}

function parseSingleQuotedStringAt(s, startIndex, allowDoubled = false) {
  if (s[startIndex] !== "'") return null;
  let out = '';
  let i = startIndex + 1;
  while (i < s.length) {
    const ch = s[i];
    if (ch === "'") {
      if (allowDoubled && s[i + 1] === "'") {
        out += "'";
        i += 2;
        continue;
      }
      return { value: out, next: i + 1 };
    }
    if (ch === '\n' || ch === '\r') return null;
    out += ch;
    i += 1;
  }
  return null;
}

function parseTomlString(rawValue) {
  const s = rawValue.trim();
  if (!s) return null;
  if (s.startsWith('"')) {
    const parsed = parseBasicTomlStringAt(s, 0);
    if (!parsed || s.slice(parsed.next).trim() !== '') return null;
    return parsed.value;
  }
  if (s.startsWith("'")) {
    const parsed = parseSingleQuotedStringAt(s, 0, false);
    if (!parsed || s.slice(parsed.next).trim() !== '') return null;
    return parsed.value;
  }
  return null;
}

function parseTomlStringArray(rawValue) {
  const s = rawValue.trim();
  if (!s.startsWith('[') || !s.endsWith(']')) return null;
  const inner = s.slice(1, -1);
  const result = [];
  let i = 0;
  while (i < inner.length) {
    while (i < inner.length && (/\s/.test(inner[i]) || inner[i] === ',')) i += 1;
    if (i >= inner.length) break;
    let parsed;
    if (inner[i] === '"') parsed = parseBasicTomlStringAt(inner, i);
    else if (inner[i] === "'") parsed = parseSingleQuotedStringAt(inner, i, false);
    else return null;
    if (!parsed) return null;
    result.push(parsed.value);
    i = parsed.next;
    while (i < inner.length && /\s/.test(inner[i])) i += 1;
    if (i < inner.length) {
      if (inner[i] !== ',') return null;
      i += 1;
    }
  }
  return result;
}

function parseTomlKey(rawKey) {
  const parts = [];
  let i = 0;
  while (i < rawKey.length) {
    while (i < rawKey.length && /\s/.test(rawKey[i])) i += 1;
    if (i >= rawKey.length) break;
    let part = '';
    if (rawKey[i] === '"' || rawKey[i] === "'") {
      const parsed = rawKey[i] === '"'
        ? parseBasicTomlStringAt(rawKey, i)
        : parseSingleQuotedStringAt(rawKey, i, false);
      if (!parsed) return null;
      part = parsed.value;
      i = parsed.next;
    } else {
      const start = i;
      while (i < rawKey.length && rawKey[i] !== '.' && !/\s/.test(rawKey[i])) i += 1;
      part = rawKey.slice(start, i).trim();
    }
    if (!part) return null;
    parts.push(part);
    while (i < rawKey.length && /\s/.test(rawKey[i])) i += 1;
    if (i < rawKey.length) {
      if (rawKey[i] !== '.') return null;
      i += 1;
    }
  }
  return parts.length > 0 ? parts : null;
}

function findTomlEquals(line) {
  let quote = null;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote === '"') {
      if (ch === '\\') i += 1;
      else if (ch === '"') quote = null;
      continue;
    }
    if (quote === "'") {
      if (ch === "'") quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === '=') return i;
  }
  return -1;
}

function collectTomlLogicalLines(text) {
  const physicalLines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const logical = [];
  let buffer = '';
  let bracketDepth = 0;
  let braceDepth = 0;
  let quote = null;
  let lineMalformed = false;

  const flush = (malformed) => {
    const trimmed = buffer.trim();
    if (trimmed) logical.push({ text: trimmed, malformed: malformed || lineMalformed });
    buffer = '';
    lineMalformed = false;
  };

  for (const rawLine of physicalLines) {
    let i = 0;
    while (i < rawLine.length) {
      const ch = rawLine[i];
      if (quote === '"""' || quote === "'''" ) {
        if (rawLine.startsWith(quote, i)) {
          buffer += quote;
          i += 3;
          quote = null;
        } else {
          buffer += ch;
          i += 1;
        }
        continue;
      }
      if (quote === '"') {
        if (ch === '\\') {
          buffer += ch;
          if (i + 1 < rawLine.length) {
            buffer += rawLine[i + 1];
            i += 2;
          } else {
            lineMalformed = true;
            i += 1;
          }
          continue;
        }
        if (ch === '"') {
          quote = null;
          buffer += ch;
          i += 1;
          continue;
        }
        buffer += ch;
        i += 1;
        continue;
      }
      if (quote === "'") {
        if (ch === "'") {
          quote = null;
          buffer += ch;
          i += 1;
          continue;
        }
        buffer += ch;
        i += 1;
        continue;
      }
      if (ch === '#') break;
      if (ch === '"' || ch === "'") {
        const triple = ch.repeat(3);
        if (rawLine.startsWith(triple, i)) {
          quote = triple;
          buffer += triple;
          i += 3;
        } else {
          quote = ch;
          buffer += ch;
          i += 1;
        }
        continue;
      }
      if (ch === '[') bracketDepth += 1;
      else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);
      else if (ch === '{') braceDepth += 1;
      else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
      buffer += ch;
      i += 1;
    }
    if (quote === '"' || quote === "'") {
      quote = null;
      lineMalformed = true;
      flush(true);
      bracketDepth = 0;
      braceDepth = 0;
      continue;
    }
    if (quote === null && bracketDepth === 0 && braceDepth === 0) {
      flush(false);
    } else {
      buffer += '\n';
    }
  }
  if (quote !== null || bracketDepth > 0 || braceDepth > 0) {
    flush(true);
  }
  return logical;
}

function classifyDependencySection(section) {
  const direct = /^(?:workspace\.)?(?:dependencies|dev-dependencies|build-dependencies)$/;
  const directSub = /^(?:workspace\.)?(?:dependencies|dev-dependencies|build-dependencies)\.(.+)$/;
  const target = /^target\..+\.(?:dev-|build-)?dependencies$/;
  const targetSub = /^target\..+\.(?:dev-|build-)?dependencies\.(.+)$/;
  if (direct.test(section) || target.test(section)) return { type: 'table' };
  let match = directSub.exec(section);
  if (!match) match = targetSub.exec(section);
  if (match) {
    const parts = parseTomlKey(match[1].trim());
    const name = parts ? parts[parts.length - 1] : null;
    if (name) return { type: 'subtable', name };
  }
  return null;
}

function parseCargoToml(text) {
  const logical = collectTomlLogicalLines(text);
  let section = '';
  let name = '';
  let hasWorkspace = false;
  let members = [];
  let hasProptest = false;
  let malformed = false;

  const considerDependency = (depName, rawValue = '') => {
    if (depName === 'proptest' || /\bpackage\s*=\s*["']proptest["']/.test(rawValue)) {
      hasProptest = true;
    }
  };

  for (const entry of logical) {
    if (entry.malformed) {
      malformed = true;
      continue;
    }
    const line = entry.text;
    if (line.startsWith('[')) {
      const arrayTable = /^\[\[([^\[\]]+)\]\]$/.exec(line);
      if (arrayTable) {
        section = arrayTable[1].trim();
        continue;
      }
      const table = /^\[([^\[\]]+)\]$/.exec(line);
      if (!table) {
        malformed = true;
        continue;
      }
      section = table[1].trim();
      if (section === 'workspace') hasWorkspace = true;
      const dependencySection = classifyDependencySection(section);
      if (dependencySection && dependencySection.type === 'subtable') {
        considerDependency(dependencySection.name);
      }
      continue;
    }
    const equalsIndex = findTomlEquals(line);
    if (equalsIndex < 0) {
      malformed = true;
      continue;
    }
    const rawKey = line.slice(0, equalsIndex).trim();
    const rawValue = line.slice(equalsIndex + 1).trim();
    const keyParts = parseTomlKey(rawKey);
    if (!keyParts || !rawValue) {
      malformed = true;
      continue;
    }

    if (section === 'package' && keyParts[0] === 'name') {
      const parsed = parseTomlString(rawValue);
      if (parsed === null) malformed = true;
      else name = parsed;
      continue;
    }
    if (section === 'workspace' && keyParts[0] === 'members') {
      const parsed = parseTomlStringArray(rawValue);
      if (parsed === null) malformed = true;
      else members = parsed;
      continue;
    }
    if (section === '' && keyParts[0] === 'package' && keyParts[1] === 'name') {
      const parsed = parseTomlString(rawValue);
      if (parsed === null) malformed = true;
      else name = parsed;
      continue;
    }
    if (section === '' && keyParts[0] === 'workspace' && keyParts[1] === 'members') {
      hasWorkspace = true;
      const parsed = parseTomlStringArray(rawValue);
      if (parsed === null) malformed = true;
      else members = parsed;
      continue;
    }
    if (section === '') {
      if (keyParts.length >= 2 && /^(?:dependencies|dev-dependencies|build-dependencies)$/.test(keyParts[0])) {
        considerDependency(keyParts[1], rawValue);
      } else if (keyParts.length >= 3 && keyParts[0] === 'workspace' && keyParts[1] === 'dependencies') {
        considerDependency(keyParts[2], rawValue);
      }
      continue;
    }
    const dependencySection = classifyDependencySection(section);
    if (dependencySection && dependencySection.type === 'table') {
      considerDependency(keyParts[0], rawValue);
    }
  }

  if (malformed) return { ok: false, name, hasWorkspace, members, hasProptest };
  return { ok: true, name, hasWorkspace, members, hasProptest };
}

function stripYamlComment(line) {
  let quote = null;
  let out = '';
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (quote === "'") {
      out += ch;
      if (ch === "'") {
        if (line[i + 1] === "'") {
          out += line[i + 1];
          i += 1;
        } else {
          quote = null;
        }
      }
      continue;
    }
    if (quote === '"') {
      out += ch;
      if (ch === '\\' && i + 1 < line.length) {
        out += line[i + 1];
        i += 1;
      } else if (ch === '"') {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      continue;
    }
    if (ch === '#') break;
    out += ch;
  }
  return out;
}

function parseYamlScalar(rawValue) {
  const s = rawValue.trim();
  if (!s) return null;
  if (s.startsWith('"')) {
    const parsed = parseBasicTomlStringAt(s, 0);
    if (!parsed || s.slice(parsed.next).trim() !== '') return null;
    return parsed.value;
  }
  if (s.startsWith("'")) {
    const parsed = parseSingleQuotedStringAt(s, 0, true);
    if (!parsed || s.slice(parsed.next).trim() !== '') return null;
    return parsed.value;
  }
  return s;
}

function parseYamlFlowArray(rawValue) {
  const s = rawValue.trim();
  if (!s.startsWith('[') || !s.endsWith(']')) return null;
  const inner = s.slice(1, -1);
  const result = [];
  let i = 0;
  while (i < inner.length) {
    while (i < inner.length && (/\s/.test(inner[i]) || inner[i] === ',')) i += 1;
    if (i >= inner.length) break;
    const start = i;
    let quote = null;
    while (i < inner.length) {
      const ch = inner[i];
      if (quote === "'") {
        if (ch === "'") {
          if (inner[i + 1] === "'") i += 2;
          else {
            quote = null;
            i += 1;
          }
        } else {
          i += 1;
        }
        continue;
      }
      if (quote === '"') {
        if (ch === '\\') i += 2;
        else if (ch === '"') {
          quote = null;
          i += 1;
        } else {
          i += 1;
        }
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        i += 1;
        continue;
      }
      if (ch === ',') break;
      i += 1;
    }
    if (quote !== null) return null;
    const token = inner.slice(start, i).trim();
    const parsed = parseYamlScalar(token);
    if (parsed === null) return null;
    result.push(parsed);
    if (i < inner.length && inner[i] === ',') i += 1;
  }
  return result;
}

function parsePnpmWorkspacePackages(text) {
  const physicalLines = text.replace(/^\uFEFF/, '').split(/\r?\n/);
  const patterns = [];
  let malformed = false;
  let inPackages = false;

  for (const rawLine of physicalLines) {
    const noComment = stripYamlComment(rawLine);
    if (noComment.trim() === '') continue;
    const indentMatch = /^[ \t]*/.exec(noComment);
    const indentText = indentMatch ? indentMatch[0] : '';
    const indent = indentText.length;
    const trimmed = noComment.trim();
    if (indentText.includes('\t')) {
      if (inPackages) malformed = true;
      continue;
    }
    if (indent === 0) {
      const match = /^packages\s*:\s*(.*)$/.exec(trimmed);
      if (!match) {
        inPackages = false;
        continue;
      }
      const rest = match[1].trim();
      if (rest === '') {
        inPackages = true;
        continue;
      }
      inPackages = false;
      if (!rest.startsWith('[')) {
        malformed = true;
        continue;
      }
      const array = parseYamlFlowArray(rest);
      if (!array) {
        malformed = true;
        continue;
      }
      patterns.push(...array);
      continue;
    }
    if (!inPackages) continue;
    if (trimmed.startsWith('-')) {
      const scalar = parseYamlScalar(trimmed.slice(1).trim());
      if (scalar === null) malformed = true;
      else patterns.push(scalar);
    } else {
      malformed = true;
      inPackages = false;
    }
  }
  if (malformed) return { ok: false, patterns: [] };
  return { ok: true, patterns };
}

function detectConfigs(regularFiles) {
  const found = [];
  for (const name of [...regularFiles].sort(compareStrings)) {
    for (const rule of CONFIG_RULES) {
      if (rule.test(name)) {
        found.push({ kind: rule.kind, name: sanitizeLabel(name, 120) });
        break;
      }
    }
  }
  return found;
}

function isTestScriptName(name) {
  return /^(?:test|tests|e2e|spec)(?:$|[:._-])/i.test(name);
}

function runnerHintsFromValue(value) {
  const strings = [];
  if (typeof value === 'string') strings.push(value);
  else if (Array.isArray(value)) {
    for (const item of value) {
      if (typeof item === 'string') strings.push(item);
    }
  }
  const found = new Set();
  const patterns = [
    ['vitest', /\bvitest\b/i],
    ['jest', /\bjest\b/i],
    ['playwright', /\bplaywright\b/i],
    ['pest', /\bpest\b/i],
    ['phpunit', /\bphpunit\b/i],
  ];
  for (const text of strings) {
    for (const [runner, pattern] of patterns) {
      if (pattern.test(text)) found.add(runner);
    }
  }
  return found;
}

function extractWorkspacePatterns(value) {
  let list = null;
  if (Array.isArray(value)) list = value;
  else if (isPlainObject(value) && Array.isArray(value.packages)) list = value.packages;
  if (!list) return [];
  return list.filter((item) => typeof item === 'string' && item.trim() !== '');
}

function fallbackPackageName(relDir, rootName) {
  if (relDir === '.') return rootName;
  const base = relDir.split('/').pop() || rootName;
  return sanitizeLabel(base, MAX_LABEL_LENGTH) || rootName;
}

function sortedDependencyNames(data) {
  const names = [];
  for (const section of NODE_DEP_SECTIONS) {
    names.push(...sortedKeys(data[section]));
  }
  return sortedUnique(names);
}

function addNodePackage(data, relDir, relFile, regularFiles, state) {
  const languages = new Set(['javascript']);
  const frameworks = new Set();
  const runners = new Set();
  const testScripts = new Set();
  const signals = new Set(['manifest:package.json']);

  const workspacePatterns = extractWorkspacePatterns(data.workspaces);
  if (workspacePatterns.length > 0) {
    addWorkspaceHint(state, relFile, workspacePatterns);
  }
  const kind = workspacePatterns.length > 0 || regularFiles.has('pnpm-workspace.yaml')
    ? 'node-workspace'
    : 'node-package';

  const configs = detectConfigs(regularFiles).filter((config) =>
    ['tsconfig', 'vite', 'vitest', 'jest', 'playwright', 'vue'].includes(config.kind));
  for (const config of configs) {
    signals.add(`config:${config.name}`);
    if (config.kind === 'tsconfig') languages.add('typescript');
    else if (config.kind === 'vue') frameworks.add('vue');
    else if (config.kind === 'vitest') runners.add('vitest');
    else if (config.kind === 'jest') runners.add('jest');
    else if (config.kind === 'playwright') runners.add('playwright');
  }

  for (const dependency of sortedDependencyNames(data)) {
    if (dependency === 'vue') {
      frameworks.add('vue');
      signals.add('dependency:vue');
    } else if (dependency === 'typescript') {
      languages.add('typescript');
      signals.add('dependency:typescript');
    } else if (dependency === 'vite') {
      signals.add('dependency:vite');
    } else if (dependency === 'vitest') {
      runners.add('vitest');
      signals.add('dependency:vitest');
    } else if (dependency === 'jest') {
      runners.add('jest');
      signals.add('dependency:jest');
    } else if (dependency === '@playwright/test' || dependency === 'playwright') {
      runners.add('playwright');
      signals.add(`dependency:${dependency}`);
    }
  }

  if (isPlainObject(data.scripts)) {
    for (const scriptName of sortedKeys(data.scripts)) {
      if (!isTestScriptName(scriptName)) continue;
      const safeName = sanitizeLabel(scriptName, 100);
      if (!safeName) continue;
      testScripts.add(safeName);
      signals.add(`test-script:${safeName}`);
      for (const runner of [...runnerHintsFromValue(data.scripts[scriptName])].sort(compareStrings)) {
        if (!NODE_RUNNERS.has(runner)) continue;
        runners.add(runner);
        signals.add(`script-hint:${runner}`);
      }
    }
  }

  state.packages.push({
    path: sanitizeRelativePath(relDir),
    name: sanitizeLabel(data.name, MAX_LABEL_LENGTH) || fallbackPackageName(relDir, state.rootName),
    kind,
    manifest: 'package.json',
    languages: sortedUnique([...languages]),
    frameworks: sortedUnique([...frameworks]),
    testRunners: sortedUnique([...runners]),
    testScripts: sortedUnique([...testScripts]),
    signals: sortedUnique([...signals]),
  });
}

function addComposerPackage(data, relDir, relFile, regularFiles, state) {
  const frameworks = new Set();
  const runners = new Set();
  const testScripts = new Set();
  const signals = new Set(['manifest:composer.json']);

  const configs = detectConfigs(regularFiles);
  for (const config of configs) {
    if (config.kind === 'phpunit') {
      signals.add(`config:${config.name}`);
      runners.add('phpunit');
    } else if (config.kind === 'artisan') {
      signals.add('file:artisan');
      frameworks.add('laravel');
    }
  }

  const dependencies = sortedUnique([
    ...sortedKeys(data.require),
    ...sortedKeys(data['require-dev']),
  ]);
  for (const dependency of dependencies) {
    if (dependency === 'laravel/framework' || dependency === 'laravel/laravel') {
      frameworks.add('laravel');
      signals.add(`dependency:${dependency}`);
    } else if (dependency === 'pestphp/pest' || dependency === 'pestphp/pest-plugin-laravel') {
      runners.add('pest');
      signals.add(`dependency:${dependency}`);
    } else if (dependency === 'phpunit/phpunit') {
      runners.add('phpunit');
      signals.add(`dependency:${dependency}`);
    }
  }

  if (isPlainObject(data.scripts)) {
    for (const scriptName of sortedKeys(data.scripts)) {
      if (!isTestScriptName(scriptName)) continue;
      const safeName = sanitizeLabel(scriptName, 100);
      if (!safeName) continue;
      testScripts.add(safeName);
      signals.add(`test-script:${safeName}`);
      for (const runner of [...runnerHintsFromValue(data.scripts[scriptName])].sort(compareStrings)) {
        if (!PHP_RUNNERS.has(runner)) continue;
        runners.add(runner);
        signals.add(`script-hint:${runner}`);
      }
    }
  }

  state.packages.push({
    path: sanitizeRelativePath(relDir),
    name: sanitizeLabel(data.name, MAX_LABEL_LENGTH) || fallbackPackageName(relDir, state.rootName),
    kind: 'composer-package',
    manifest: 'composer.json',
    languages: ['php'],
    frameworks: sortedUnique([...frameworks]),
    testRunners: sortedUnique([...runners]),
    testScripts: sortedUnique([...testScripts]),
    signals: sortedUnique([...signals]),
  });
}

function addCargoPackage(parsed, relDir, relFile, state) {
  const runners = new Set(['rust-builtin']);
  const signals = new Set(['manifest:Cargo.toml']);
  if (parsed.hasProptest) {
    runners.add('proptest');
    signals.add('dependency:proptest');
  }
  if (parsed.members.length > 0) {
    addWorkspaceHint(state, relFile, parsed.members);
  }
  const kind = parsed.name ? 'cargo-crate' : 'cargo-workspace';
  state.packages.push({
    path: sanitizeRelativePath(relDir),
    name: sanitizeLabel(parsed.name, MAX_LABEL_LENGTH) || fallbackPackageName(relDir, state.rootName),
    kind,
    manifest: 'Cargo.toml',
    languages: ['rust'],
    frameworks: [],
    testRunners: sortedUnique([...runners]),
    testScripts: [],
    signals: sortedUnique([...signals]),
  });
}

function scanDirectory(state, absDir, relDir, depth) {
  if (state.stop) return;
  state.directoriesScanned += 1;
  let entryNames;
  try {
    entryNames = fs.readdirSync(absDir);
  } catch {
    if (relDir === '.') throw new RootError();
    addWarning(state, `unreadable directory skipped: ${sanitizeRelativePath(relDir)}`);
    return;
  }
  entryNames.sort(compareStrings);

  const regularFiles = new Set();
  const manifestEntries = [];
  const subdirectories = [];

  for (const name of entryNames) {
    if (state.stop) break;
    if (state.entriesScanned >= MAX_ENTRIES) {
      state.truncated = true;
      state.entryLimitHit = true;
      state.stop = true;
      break;
    }
    state.entriesScanned += 1;
    const absEntry = path.join(absDir, name);
    const relEntry = joinRelative(relDir, name);
    let stat;
    try {
      stat = fs.lstatSync(absEntry);
    } catch {
      addWarning(state, `unreadable entry skipped: ${sanitizeRelativePath(relEntry)}`);
      continue;
    }
    if (stat.isSymbolicLink()) {
      state.symlinksSkipped += 1;
      continue;
    }
    if (stat.isDirectory()) {
      if (isHiddenOrNoiseDir(name)) continue;
      if (depth >= state.maxDepth) {
        state.truncated = true;
        state.depthLimitHit = true;
        continue;
      }
      subdirectories.push({ abs: absEntry, rel: relEntry });
      continue;
    }
    if (!stat.isFile()) continue;
    if (name.startsWith('.')) continue;

    regularFiles.add(name);
    if (relDir === '.' && LOCKFILE_MANAGERS.has(name)) {
      state.packageManagers.push({ name: LOCKFILE_MANAGERS.get(name), evidence: name });
    }
    if (MANIFEST_FILES.has(name)) {
      manifestEntries.push({ name, abs: absEntry, relDir, relFile: relEntry });
    }
  }

  for (const entry of manifestEntries) {
    if (state.stop) break;
    if (state.manifestsProcessed >= MAX_MANIFESTS) {
      state.truncated = true;
      state.manifestLimitHit = true;
      state.stop = true;
      break;
    }
    state.manifestsProcessed += 1;
    const read = readBoundedUtf8(entry.abs, MAX_MANIFEST_BYTES);
    if (!read.ok) {
      const relFile = sanitizeRelativePath(entry.relFile);
      if (read.reason === 'too-large') {
        state.truncated = true;
        addWarning(state, `manifest size limit reached; skipped: ${relFile}`);
      } else if (read.reason !== 'not-file') {
        addWarning(state, `unreadable manifest skipped: ${relFile}`);
      }
      continue;
    }
    const relFile = sanitizeRelativePath(entry.relFile);

    if (entry.name === 'pnpm-workspace.yaml') {
      const parsed = parsePnpmWorkspacePackages(read.text);
      if (!parsed.ok) {
        addWarning(state, `malformed manifest: ${relFile} (unsupported YAML packages declaration)`);
      } else if (parsed.patterns.length > 0) {
        addWorkspaceHint(state, relFile, parsed.patterns);
      }
      continue;
    }

    if (entry.name === 'package.json') {
      const parsed = parseJsonObject(read.text);
      if (!parsed.ok) {
        addWarning(state, `malformed manifest: ${relFile} (invalid JSON)`);
        continue;
      }
      addNodePackage(parsed.value, entry.relDir, relFile, regularFiles, state);
      continue;
    }

    if (entry.name === 'composer.json') {
      const parsed = parseJsonObject(read.text);
      if (!parsed.ok) {
        addWarning(state, `malformed manifest: ${relFile} (invalid JSON)`);
        continue;
      }
      addComposerPackage(parsed.value, entry.relDir, relFile, regularFiles, state);
      continue;
    }

    if (entry.name === 'Cargo.toml') {
      const parsed = parseCargoToml(read.text);
      if (!parsed.ok) {
        addWarning(state, `malformed manifest: ${relFile} (TOML parse failed)`);
        continue;
      }
      addCargoPackage(parsed, entry.relDir, relFile, state);
    }
  }

  for (const subdir of subdirectories) {
    if (state.stop) break;
    scanDirectory(state, subdir.abs, subdir.rel, depth + 1);
  }
}

function comparePackages(a, b) {
  return compareStrings(a.path, b.path)
    || compareStrings(a.kind, b.kind)
    || compareStrings(a.manifest, b.manifest)
    || compareStrings(a.name, b.name);
}

function buildRecommendations(packages) {
  const groups = new Map();
  const add = (skill, packagePath, reason) => {
    let group = groups.get(skill);
    if (!group) {
      group = { paths: new Set(), reasons: new Set() };
      groups.set(skill, group);
    }
    group.paths.add(packagePath);
    group.reasons.add(reason);
  };

  for (const pkg of packages) {
    if (pkg.languages.includes('javascript') || pkg.languages.includes('typescript')) {
      add('javascript-typescript', pkg.path, 'JavaScript/TypeScript package manifest detected.');
    }
    if (pkg.frameworks.includes('vue')) {
      add('vue', pkg.path, 'Vue dependency or config detected.');
    }
    if (pkg.frameworks.includes('laravel')) {
      add('laravel', pkg.path, 'Laravel dependency or artisan file detected.');
    }
    if (pkg.languages.includes('rust')) {
      add('rust', pkg.path, 'Rust Cargo manifest detected.');
    }
    if (pkg.testRunners.includes('vitest')) {
      add('vitest', pkg.path, 'Vitest dependency, config, or test-script hint detected.');
    }
    if (pkg.testRunners.includes('pest')) {
      add('pestphp', pkg.path, 'Pest dependency or composer test-script hint detected.');
    }
    if (pkg.languages.includes('rust') || pkg.testRunners.includes('rust-builtin') || pkg.testRunners.includes('proptest')) {
      add('rust-testing', pkg.path, 'Rust Cargo manifests provide the built-in test harness; proptest is flagged where detected.');
    }
  }

  const families = new Set();
  for (const pkg of packages) {
    for (const language of pkg.languages) {
      if (language === 'javascript' || language === 'typescript') families.add('javascript');
      else if (language === 'php') families.add('php');
      else if (language === 'rust') families.add('rust');
    }
  }
  const architectureReasons = [];
  if (families.size >= 2) {
    architectureReasons.push(`Multiple runtime families detected (${[...families].sort(compareStrings).join(', ')}).`);
  }
  if (packages.length >= 2) {
    architectureReasons.push(`Multiple package records detected (${packages.length}).`);
  }
  if (architectureReasons.length > 0) {
    for (const pkg of packages) {
      for (const reason of architectureReasons) {
        add('architecture-designer', pkg.path, reason);
      }
    }
  }

  return [...groups.keys()].sort(compareStrings).map((skill) => {
    const group = groups.get(skill);
    return {
      skill,
      reasons: sortedUnique([...group.reasons]),
      affectedPackages: sortedUnique([...group.paths]),
    };
  });
}

function finalizeResult(state) {
  if (state.depthLimitHit) {
    addWarning(state, 'scan depth limit reached; deeper directories were skipped');
  }
  if (state.entryLimitHit) {
    addWarning(state, 'entry limit reached; scan stopped early');
  }
  if (state.manifestLimitHit) {
    addWarning(state, 'manifest limit reached; remaining manifests were skipped');
  }

  const packages = [...state.packages].sort(comparePackages);
  const managerSeen = new Map();
  for (const manager of state.packageManagers) {
    const key = `${manager.name}\u0000${manager.evidence}`;
    managerSeen.set(key, { name: manager.name, evidence: manager.evidence });
  }
  const packageManagers = [...managerSeen.values()].sort((a, b) =>
    compareStrings(a.name, b.name) || compareStrings(a.evidence, b.evidence));
  const workspaces = [...state.workspaceHints].sort((a, b) => compareStrings(a.source, b.source));
  const languages = sortedUnique(packages.flatMap((pkg) => pkg.languages));

  return {
    schemaVersion: SCHEMA_VERSION,
    repository: {
      root: '.',
      name: state.rootName,
      packageManagers,
      workspaces,
      languages,
    },
    packages,
    recommendations: buildRecommendations(packages),
    warnings: [...state.warnings].sort(compareStrings),
    limits: {
      maxDepth: state.maxDepth,
      directoriesScanned: state.directoriesScanned,
      entriesScanned: state.entriesScanned,
      truncated: state.truncated,
      symlinksSkipped: state.symlinksSkipped,
    },
  };
}

function mapRepository(rootAbs, maxDepth) {
  const state = {
    maxDepth,
    rootName: sanitizeLabel(path.basename(rootAbs), MAX_LABEL_LENGTH) || 'repository',
    directoriesScanned: 0,
    entriesScanned: 0,
    symlinksSkipped: 0,
    manifestsProcessed: 0,
    truncated: false,
    stop: false,
    depthLimitHit: false,
    entryLimitHit: false,
    manifestLimitHit: false,
    warnings: new Set(),
    packageManagers: [],
    workspaceHints: [],
    packages: [],
  };
  scanDirectory(state, rootAbs, '.', 0);
  return finalizeResult(state);
}

function renderMarkdown(result) {
  const lines = [];
  lines.push('# Project reconnaissance map');
  lines.push('');
  lines.push('Read-only static map. Treat every signal as a hint, not proof, and verify selected manifests and configs before acting.');
  lines.push('');
  lines.push('## Repository');
  lines.push(`- Root: ${mdCode(result.repository.root)}`);
  lines.push(`- Name: ${mdCode(result.repository.name)}`);
  const managerText = result.repository.packageManagers.length > 0
    ? result.repository.packageManagers.map((manager) => `${mdCode(manager.name)} (${mdCode(manager.evidence)})`).join(', ')
    : 'none detected from root lockfile names';
  lines.push(`- Package managers: ${managerText}`);
  const workspaceText = result.repository.workspaces.length > 0
    ? result.repository.workspaces.map((workspace) =>
      `${mdCode(workspace.source)} (${workspace.patterns.map((pattern) => mdCode(pattern)).join(', ')})`).join('; ')
    : 'none declared';
  lines.push(`- Workspace hints: ${workspaceText}`);
  lines.push(`- Languages: ${formatCodeList(result.repository.languages)}`);
  lines.push('');
  lines.push('## Packages');
  if (result.packages.length === 0) {
    lines.push('No supported package manifests found inside scan bounds.');
  } else {
    for (const pkg of result.packages) {
      lines.push(`### ${mdCode(pkg.path)} - ${mdCode(pkg.name)} (${pkg.kind})`);
      lines.push(`- Manifest: ${mdCode(pkg.manifest)}`);
      lines.push(`- Languages: ${formatCodeList(pkg.languages)}`);
      lines.push(`- Frameworks: ${formatCodeList(pkg.frameworks)}`);
      lines.push(`- Test runners: ${formatCodeList(pkg.testRunners)}`);
      lines.push(`- Test scripts: ${formatCodeList(pkg.testScripts)}`);
      lines.push(`- Signals: ${formatCodeList(pkg.signals)}`);
      lines.push('');
    }
  }
  lines.push('## Recommendations');
  if (result.recommendations.length === 0) {
    lines.push('No specialist skill recommendation triggered by current signals.');
  } else {
    for (const recommendation of result.recommendations) {
      const reasons = recommendation.reasons.map((reason) => sanitizeLabel(reason, 300)).join(' ');
      lines.push(`- ${mdCode(recommendation.skill)}: ${reasons} Affected packages: ${formatCodeList(recommendation.affectedPackages)}.`);
    }
  }
  lines.push('');
  lines.push('## Warnings and limits');
  if (result.warnings.length === 0) {
    lines.push('- Warnings: none');
  } else {
    for (const warning of result.warnings) {
      lines.push(`- Warning: ${sanitizeLabel(warning, 500)}`);
    }
  }
  const limits = result.limits;
  lines.push(`- Limits: max depth ${limits.maxDepth}; directories scanned ${limits.directoriesScanned}; entries scanned ${limits.entriesScanned}; symlinks skipped ${limits.symlinksSkipped}; truncated ${limits.truncated}`);
  lines.push('');
  return lines.join('\n');
}

function parseMaxDepth(value) {
  if (!/^\d+$/.test(value)) throw new CliError();
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < MIN_MAX_DEPTH || parsed > MAX_MAX_DEPTH) throw new CliError();
  return parsed;
}

function parseArgs(argv) {
  if (argv.includes('--help')) return { help: true };
  let rootArg = null;
  let json = false;
  let maxDepth = DEFAULT_MAX_DEPTH;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--json') {
      json = true;
      continue;
    }
    if (arg === '--root') {
      if (i + 1 >= argv.length) throw new CliError();
      rootArg = argv[i + 1];
      i += 1;
      continue;
    }
    if (arg.startsWith('--root=')) {
      const value = arg.slice('--root='.length);
      if (!value) throw new CliError();
      rootArg = value;
      continue;
    }
    if (arg === '--max-depth') {
      if (i + 1 >= argv.length) throw new CliError();
      maxDepth = parseMaxDepth(argv[i + 1]);
      i += 1;
      continue;
    }
    if (arg.startsWith('--max-depth=')) {
      maxDepth = parseMaxDepth(arg.slice('--max-depth='.length));
      continue;
    }
    throw new CliError();
  }
  return { help: false, rootArg, json, maxDepth };
}

function main(argv) {
  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    if (error instanceof CliError) {
      process.stderr.write('Error: invalid arguments. Use --help.\n');
      return 2;
    }
    throw error;
  }
  if (args.help) {
    process.stdout.write(HELP_TEXT);
    return 0;
  }

  let rootAbs;
  try {
    const requestedRoot = args.rootArg === null ? process.cwd() : args.rootArg;
    const resolved = path.resolve(requestedRoot);
    const stat = fs.statSync(resolved);
    if (!stat.isDirectory()) throw new Error('not a directory');
    rootAbs = fs.realpathSync(resolved);
  } catch {
    process.stderr.write('Error: root must be an existing directory.\n');
    return 2;
  }

  let result;
  try {
    result = mapRepository(rootAbs, args.maxDepth);
  } catch (error) {
    if (error instanceof RootError) {
      process.stderr.write('Error: root must be an existing readable directory.\n');
      return 2;
    }
    process.stderr.write('Error: reconnaissance failed.\n');
    return 1;
  }

  if (args.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    process.stdout.write(renderMarkdown(result));
  }
  return 0;
}

process.exitCode = main(process.argv.slice(2));
