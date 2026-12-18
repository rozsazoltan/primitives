import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const referencesDir = path.join(skillRoot, 'references');

export const defaultExcludes = [
  '**/.git/**',
  '**/node_modules/**',
  '**/vendor/**',
  '**/target/**',
  '**/dist/**',
  '**/build/**',
  '**/coverage/**',
  '**/.elegance-swarm/**',
  '**/.planning/**',
  '**/__generated__/**',
  '**/generated/**',
  '*.generated.*',
  'bun.lock',
  'bun.lockb',
  'deno.lock',
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock',
  'npm-shrinkwrap.json',
  'composer.lock',
  'Cargo.lock',
  '*.min.js',
  '*.min.css',
  '*.map',
];

export const allowedCategories = new Set([
  'dead-code',
  'duplicate',
  'naming',
  'comment',
  'test',
  'complexity',
  'dependency',
  'design-review',
]);

export const riskValues = new Set(['auto', 'confirm', 'never']);
export const decisionValues = new Set(['apply', 'confirm', 'keep', 'issue']);

export function loadProfiles() {
  const file = path.join(referencesDir, 'profiles.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (!data || typeof data !== 'object' || !data.profiles || typeof data.profiles !== 'object') {
    throw new Error(`Invalid profiles registry: ${file}`);
  }
  return data.profiles;
}

export function globToRegExp(pattern) {
  let out = '^';
  for (let i = 0; i < pattern.length; i += 1) {
    const char = pattern[i];
    if (char === '*') {
      if (pattern[i + 1] === '*') {
        i += 1;
        if (pattern[i + 1] === '/') {
          i += 1;
          out += '(?:.*/)?';
        } else {
          out += '.*';
        }
      } else {
        out += '[^/]*';
      }
    } else if (char === '?') {
      out += '[^/]';
    } else {
      out += char.replace(/[.+^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp(`${out}$`);
}

export function normalizeRel(relPath) {
  return String(relPath).replaceAll('\\', '/');
}

export function matchesGlob(relPath, pattern) {
  const normalized = normalizeRel(relPath);
  const slash = pattern.includes('/');
  const target = slash ? normalized : path.posix.basename(normalized);
  return globToRegExp(pattern).test(target);
}

export function isExcluded(relPath, extraPatterns = []) {
  const normalized = normalizeRel(relPath);
  return [...defaultExcludes, ...extraPatterns].some((pattern) => matchesGlob(normalized, pattern));
}

export function validPath(file) {
  return typeof file === 'string' && !/^[a-z]:|[\\\0\r\n\uFFFD]/i.test(file)
    && !file.split('/').some((part) => !part || part === '.' || part === '..');
}

export function matchProfiles(profiles, relPath) {
  const normalized = normalizeRel(relPath);
  return Object.entries(profiles)
    .filter(([, profile]) => Array.isArray(profile.match) && profile.match.some((pattern) => matchesGlob(normalized, pattern)))
    .map(([name]) => name)
    .sort();
}

export function isTestFile(relPath) {
  const normalized = normalizeRel(relPath);
  const parts = normalized.split('/');
  const base = parts.pop() ?? '';
  if (parts.some((part) => /^(__tests__|tests?|specs?)$/i.test(part))) {
    return true;
  }
  return (
    /(?:^|[._-])(?:test|spec)(?:[._-]|$)/i.test(base) ||
    /^test_.*\.(?:py|php|js|mjs|cjs|ts|tsx|rs)$/i.test(base) ||
    /(?:Test|Tests)\.php$/.test(base) ||
    /_test\.(?:go|rs|py|js|ts)$/i.test(base)
  );
}

export function git(root, args) {
  return execFileSync('git', ['-C', root, ...args], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

export function tryGit(root, args) {
  try {
    return { ok: true, output: git(root, args) };
  } catch (error) {
    return {
      ok: false,
      output: '',
      stderr: String(error?.stderr ?? error?.message ?? error).trim(),
    };
  }
}

export function collectJsonFiles(inputPath) {
  const resolved = path.resolve(inputPath);
  if (!fs.existsSync(resolved)) {
    throw new Error(`Path does not exist: ${resolved}`);
  }
  const stat = fs.statSync(resolved);
  if (stat.isFile()) {
    return [resolved];
  }
  if (!stat.isDirectory()) {
    throw new Error(`Path is not a file or directory: ${resolved}`);
  }
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && entry.name.endsWith('.json')) {
        files.push(full);
      }
    }
  };
  walk(resolved);
  files.sort();
  return files;
}

export function loadFindings(inputPath) {
  const files = collectJsonFiles(inputPath);
  const entries = [];
  for (const source of files) {
    let raw;
    try {
      raw = JSON.parse(fs.readFileSync(source, 'utf8'));
    } catch (error) {
      throw new Error(`Invalid JSON in ${source}: ${error.message}`);
    }
    const list = Array.isArray(raw) ? raw : [raw];
    for (const finding of list) {
      entries.push({ source, finding });
    }
  }
  return entries;
}

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateFinding(finding, profiles) {
  const errors = [];
  if (!finding || typeof finding !== 'object' || Array.isArray(finding)) {
    return ['Finding must be a JSON object.'];
  }

  if (!nonEmptyString(finding.id)) errors.push('id must be a non-empty string.');
  if (!nonEmptyString(finding.profile) || !Object.hasOwn(profiles, finding.profile)) {
    errors.push(`profile must be one of: ${Object.keys(profiles).sort().join(', ')}.`);
  }
  if (!allowedCategories.has(finding.category)) {
    errors.push(`category must be one of: ${[...allowedCategories].sort().join(', ')}.`);
  }
  if (!riskValues.has(finding.risk)) {
    errors.push('risk must be one of: auto, confirm, never.');
  }
  if (!decisionValues.has(finding.decision)) {
    errors.push('decision must be one of: apply, confirm, keep, issue.');
  }
  if (!nonEmptyString(finding.file)) {
    errors.push('file must be a non-empty repository-relative path.');
  } else {
    const normalized = normalizeRel(finding.file);
    if (normalized.split('/').includes('..')) {
      errors.push('file must not contain "..".');
    } else if (!validPath(finding.file)) {
      errors.push('file must be a repository-relative POSIX file path.');
    } else if (finding.decision === 'apply') {
      const matches = matchProfiles(profiles, finding.file);
      if (!matches.includes(finding.profile) || matches.some((name) => name.startsWith('deps-'))
          || isExcluded(finding.file) || isTestFile(finding.file)
          || !['dead-code', 'comment', 'complexity'].includes(finding.category)) {
        errors.push('Automatic edits require a matching source profile and a safe category outside tests and excluded paths.');
      }
    }
  }
  if (finding.line !== undefined && (!Number.isInteger(finding.line) || finding.line < 1)) {
    errors.push('line must be a positive integer when provided.');
  }
  if (!nonEmptyString(finding.summary)) errors.push('summary must be a non-empty string.');
  if (
    !Array.isArray(finding.evidence) ||
    finding.evidence.length === 0 ||
    finding.evidence.some((item) => !nonEmptyString(item))
  ) {
    errors.push('evidence must be a non-empty array of non-empty strings.');
  }
  if (!nonEmptyString(finding.rationale)) errors.push('rationale must be a non-empty string.');

  if (finding.decision === 'apply' && finding.risk !== 'auto') {
    errors.push('decision "apply" requires risk "auto".');
  }
  if (finding.decision === 'confirm' && finding.risk !== 'confirm') {
    errors.push(`decision "confirm" cannot use risk "${finding.risk}".`);
  }
  if (finding.decision === 'issue') {
    const issue = finding.issue;
    if (!issue || typeof issue !== 'object' || Array.isArray(issue)) {
      errors.push('decision "issue" requires an issue object.');
    } else {
      for (const field of ['title', 'reason', 'suggestedAction', 'verification']) {
        if (!nonEmptyString(issue[field])) {
          errors.push(`issue.${field} must be a non-empty string.`);
        }
      }
    }
  }

  return errors;
}
