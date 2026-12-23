#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TARGETS = ['laravel', 'vue', 'rust', 'javascript-typescript', 'architecture-designer', 'vitest', 'pestphp', 'rust-testing', 'project-recon'];
const SYNCED = ['mariadb', 'caveman-skills', 'unslop-anything'];
const SYNCED_PREFIXES = ['mengto-'];
const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '../../..');
const USAGE = `Usage: node skills/stack-skill-updater/scripts/check-package.mjs <target>\nAllowed maintained targets: ${TARGETS.join(', ')}`;

class Refusal extends Error {}

function lstatIfExists(targetPath) {
  try {
    return fs.lstatSync(targetPath);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

function assertRealDirectory(targetPath, label) {
  const stat = lstatIfExists(targetPath);
  if (!stat) throw new Refusal(`${label} does not exist`);
  if (stat.isSymbolicLink()) throw new Refusal(`${label} is a symlink; refusing to follow it`);
  if (!stat.isDirectory()) throw new Refusal(`${label} is not a directory`);
}

function isSyncedPackage(target) {
  return SYNCED.includes(target) || SYNCED_PREFIXES.some((prefix) => target.startsWith(prefix));
}

function countChar(value, char) {
  let count = 0;
  for (const current of value) if (current === char) count += 1;
  return count;
}

function stripInlineCode(line) {
  let result = '';
  let index = 0;
  while (index < line.length) {
    if (line[index] === '`') {
      let run = 1;
      while (line[index + run] === '`') run += 1;
      const marker = '`'.repeat(run);
      const end = line.indexOf(marker, index + run);
      if (end !== -1) {
        result += ' '.repeat(end + run - index);
        index = end + run;
        continue;
      }
    }
    result += line[index];
    index += 1;
  }
  return result;
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && (args[0] === '--help' || args[0] === '-h')) {
    console.log(USAGE);
    return;
  }
  if (args.length !== 1) throw new Refusal(`select exactly one maintained target\n${USAGE}`);

  const target = args[0];
  if (!TARGETS.includes(target)) {
    if (isSyncedPackage(target)) {
      throw new Refusal(`"${target}" is a synchronized package; edit its generator instead`);
    }
    throw new Refusal(`"${target}" is not a maintained target\n${USAGE}`);
  }

  const skillsDir = path.join(REPO_ROOT, 'skills');
  const packageDir = path.join(skillsDir, target);
  const packageLabel = `skills/${target}`;
  assertRealDirectory(skillsDir, 'skills/');
  assertRealDirectory(packageDir, packageLabel);

  const errors = [];
  const warnings = [];
  const entries = new Map();
  const markdownFiles = [];
  const textCache = new Map();
  const scans = new Map();

  function walk(dir, relative) {
    let listing;
    try {
      listing = fs.readdirSync(dir, { withFileTypes: true });
    } catch (error) {
      errors.push(`${relative || '.'}: cannot read directory (${error.code ?? error.message})`);
      return;
    }
    listing.sort((left, right) => left.name.localeCompare(right.name));
    for (const item of listing) {
      const childRelative = relative ? `${relative}/${item.name}` : item.name;
      const fullPath = path.join(dir, item.name);
      let stat;
      try {
        stat = fs.lstatSync(fullPath);
      } catch (error) {
        entries.set(childRelative, 'unreadable');
        errors.push(`${childRelative}: cannot inspect entry (${error.code ?? error.message})`);
        continue;
      }
      if (stat.isSymbolicLink()) {
        entries.set(childRelative, 'symlink');
        errors.push(`${childRelative}: symlink refused; not followed`);
      } else if (stat.isDirectory()) {
        entries.set(childRelative, 'dir');
        walk(fullPath, childRelative);
      } else if (stat.isFile()) {
        entries.set(childRelative, 'file');
        if (item.name.endsWith('.md')) markdownFiles.push(childRelative);
      } else {
        entries.set(childRelative, 'other');
        errors.push(`${childRelative}: unsupported filesystem entry`);
      }
    }
  }

  function readText(relative) {
    if (textCache.has(relative)) return textCache.get(relative);
    if (entries.get(relative) !== 'file') {
      textCache.set(relative, null);
      return null;
    }
    const fullPath = path.join(packageDir, ...relative.split('/'));
    let fd;
    try {
      fd = fs.openSync(fullPath, fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0));
      const stat = fs.fstatSync(fd);
      if (!stat.isFile()) {
        errors.push(`${relative}: not a regular file`);
        textCache.set(relative, null);
        return null;
      }
      const bytes = fs.readFileSync(fd);
      const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
      textCache.set(relative, text);
      return text;
    } catch (error) {
      errors.push(`${relative}: cannot read UTF-8 file (${error.code ?? error.message})`);
      textCache.set(relative, null);
      return null;
    } finally {
      if (fd !== undefined) fs.closeSync(fd);
    }
  }

  function requireFile(relative) {
    const type = entries.get(relative);
    if (type === 'symlink') return null;
    if (type !== 'file') {
      errors.push(`${relative}: required file missing`);
      return null;
    }
    return readText(relative);
  }

  function checkTextHygiene(relative, text) {
    if (text.includes('\r')) errors.push(`${relative}: must use LF line endings`);
    if (!text.endsWith('\n')) errors.push(`${relative}: missing final newline`);
    const lines = text.split('\n');
    for (let index = 0; index < lines.length; index += 1) {
      if (/[ \t]+$/.test(lines[index])) errors.push(`${relative}:${index + 1}: trailing whitespace`);
    }
  }

  function parseFrontmatter(relative, text) {
    const lines = text.split('\n');
    if (lines[0] !== '---') {
      errors.push(`${relative}:1: missing YAML frontmatter opening ---`);
      return {};
    }
    let end = -1;
    for (let index = 1; index < lines.length; index += 1) {
      if (lines[index] === '---') {
        end = index;
        break;
      }
    }
    if (end === -1) {
      errors.push(`${relative}: missing YAML frontmatter closing ---`);
      return {};
    }
    const meta = {};
    for (let index = 1; index < end; index += 1) {
      const line = lines[index];
      if (!line.trim() || /^\s/.test(line)) continue;
      const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!match) {
        errors.push(`${relative}:${index + 1}: unsupported frontmatter line`);
        continue;
      }
      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      meta[match[1]] = value;
    }
    for (const key of ['name', 'description']) {
      if (!meta[key]) errors.push(`${relative}: frontmatter ${key} must be non-empty`);
    }
    return meta;
  }

  function parseManifest(relative, text, expectedName) {
    const meta = {};
    for (const line of text.split('\n')) {
      if (!line.trim() || /^\s/.test(line) || line.trimStart().startsWith('#')) continue;
      const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
      if (!match) continue;
      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      meta[match[1]] = value;
    }
    if (meta.name !== expectedName) {
      errors.push(`${relative}: name must match target "${expectedName}"`);
    }
    if (!/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/.test(meta.version ?? '')) {
      errors.push(`${relative}: version must be a semantic version like 1.0.0`);
    }
    if (!meta.description) errors.push(`${relative}: description must be non-empty`);
  }

  function scanMarkdown(relative, text) {
    const links = [];
    const activeLines = [];
    const lines = text.split('\n');
    let fence = null;
    for (let index = 0; index < lines.length; index += 1) {
      const lineNumber = index + 1;
      const line = lines[index];
      if (fence) {
        const close = line.match(/^ {0,3}(`{3,}|~{3,})\s*$/);
        if (close && close[1][0] === fence.char && close[1].length >= fence.length) fence = null;
        continue;
      }
      const open = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
      if (open) {
        fence = { char: open[1][0], length: open[1].length, line: lineNumber };
        continue;
      }
      const prose = stripInlineCode(line);
      activeLines.push({ number: lineNumber, text: prose });
      const linkPattern = /!?\[[^\]]*\]\(\s*(?:<([^>]*)>|([^\s)]+))(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)/g;
      let match;
      while ((match = linkPattern.exec(prose)) !== null) {
        links.push({ destination: match[1] ?? match[2], line: lineNumber });
      }
    }
    if (fence) errors.push(`${relative}:${fence.line}: unclosed code fence`);
    return { links, activeLines };
  }

  function resolveLocalLink(fromRelative, destination, lineNumber) {
    if (destination.startsWith('#')) return null;
    if (/^[A-Za-z][A-Za-z0-9+.-]*:/.test(destination)) {
      if (/^(https?|mailto):/i.test(destination)) return null;
      errors.push(`${fromRelative}:${lineNumber}: unsupported link scheme in ${destination}`);
      return null;
    }
    const cut = destination.search(/[?#]/);
    let localPath = cut === -1 ? destination : destination.slice(0, cut);
    if (!localPath) return null;
    try {
      localPath = decodeURIComponent(localPath);
    } catch {
      errors.push(`${fromRelative}:${lineNumber}: invalid percent-encoding in local link ${destination}`);
      return null;
    }
    if (localPath.includes('\0') || localPath.includes('\\')) {
      errors.push(`${fromRelative}:${lineNumber}: unsafe local link path ${destination}`);
      return null;
    }
    if (localPath.startsWith('/')) {
      errors.push(`${fromRelative}:${lineNumber}: local link must stay relative to the package: ${destination}`);
      return null;
    }
    const fromDirectory = path.posix.dirname(fromRelative);
    const normalized = path.posix.normalize(path.posix.join(fromDirectory, localPath));
    const targetRelative = normalized.replace(/\/+$/, '') || normalized;
    if (
      targetRelative === '.' ||
      targetRelative === '..' ||
      targetRelative.startsWith('../') ||
      targetRelative.startsWith('/')
    ) {
      errors.push(`${fromRelative}:${lineNumber}: local link escapes the package: ${destination}`);
      return null;
    }
    const type = entries.get(targetRelative);
    if (type === 'file' || type === 'dir') return targetRelative;
    if (type === 'symlink') {
      errors.push(`${fromRelative}:${lineNumber}: local link targets a symlink; not followed: ${destination}`);
    } else {
      errors.push(`${fromRelative}:${lineNumber}: broken local link: ${destination}`);
    }
    return null;
  }

  function checkBibliography(relative, scan, text) {
    if (!text.trim()) {
      errors.push(`${relative}: bibliography is empty`);
      return 0;
    }
    const occurrences = new Map();
    let urlCount = 0;
    for (const { number, text: line } of scan.activeLines) {
      const urlPattern = /https?:\/\/[^\s<>"'`]+/gi;
      let match;
      while ((match = urlPattern.exec(line)) !== null) {
        let raw = match[0];
        while (/[.,;:!?]$/.test(raw)) raw = raw.slice(0, -1);
        for (const [open, close] of [['(', ')'], ['[', ']'], ['{', '}']]) {
          while (raw.endsWith(close) && countChar(raw, open) < countChar(raw, close)) {
            raw = raw.slice(0, -1);
          }
        }
        urlCount += 1;
        let url;
        try {
          url = new URL(raw);
        } catch {
          errors.push(`${relative}:${number}: malformed bibliography URL: ${raw}`);
          continue;
        }
        if (url.protocol !== 'https:') {
          errors.push(`${relative}:${number}: bibliography URL must use HTTPS: ${raw}`);
        }
        if (!url.hostname) errors.push(`${relative}:${number}: bibliography URL is missing a host`);
        if (url.username || url.password) {
          errors.push(`${relative}:${number}: bibliography URL must not contain credentials`);
        }
        const key = url.href;
        if (!occurrences.has(key)) occurrences.set(key, []);
        occurrences.get(key).push(number);
      }
    }
    if (urlCount === 0) errors.push(`${relative}: bibliography contains no URLs`);
    for (const [url, lines] of occurrences) {
      if (lines.length > 1) {
        warnings.push(`${relative}:${lines[0]}: duplicate bibliography URL ${url} (lines ${lines.join(', ')})`);
      }
    }
    return urlCount;
  }

  walk(packageDir, '');

  const skillText = requireFile('SKILL.md');
  const manifestText = requireFile('apm.yml');
  const sourcesText = requireFile('references/sources.md');

  if (skillText !== null) {
    checkTextHygiene('SKILL.md', skillText);
    const meta = parseFrontmatter('SKILL.md', skillText);
    if (meta.name && meta.name !== target) {
      errors.push(`SKILL.md: frontmatter name must match target "${target}"`);
    }
  }
  if (manifestText !== null) {
    checkTextHygiene('apm.yml', manifestText);
    parseManifest('apm.yml', manifestText, target);
  }

  const outgoing = new Map();
  let localLinkCount = 0;
  const markdownSet = new Set(markdownFiles);
  for (const relative of markdownFiles) {
    const text = readText(relative);
    if (text === null) continue;
    if (relative !== 'SKILL.md') checkTextHygiene(relative, text);
    const scan = scanMarkdown(relative, text);
    scans.set(relative, scan);
    const targets = new Set();
    for (const link of scan.links) {
      const resolved = resolveLocalLink(relative, link.destination, link.line);
      if (resolved) {
        targets.add(resolved);
        localLinkCount += 1;
      }
    }
    outgoing.set(relative, targets);
  }

  const reached = new Set(['SKILL.md']);
  const queue = ['SKILL.md'];
  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of outgoing.get(current) ?? []) {
      if (reached.has(next)) continue;
      reached.add(next);
      if (markdownSet.has(next)) queue.push(next);
    }
  }
  for (const [relative, type] of entries) {
    if (type === 'file' && relative.startsWith('references/') && !reached.has(relative)) {
      errors.push(`${relative}: reference is not reachable from SKILL.md via local Markdown links`);
    }
  }

  const sourceScan = scans.get('references/sources.md');
  const sourceUrlCount =
    sourcesText !== null && sourceScan
      ? checkBibliography('references/sources.md', sourceScan, sourcesText)
      : 0;

  const lines = [
    `Target: ${target} (${packageLabel})`,
    `Result: ${errors.length === 0 ? 'PASS' : 'FAIL'} (${errors.length} errors, ${warnings.length} warnings)`,
    `Checked: ${markdownFiles.length} Markdown files, ${localLinkCount} local links, ${sourceUrlCount} bibliography URLs`,
  ];
  for (const warning of warnings) lines.push(`WARN ${warning}`);
  for (const error of errors) lines.push(`ERROR ${error}`);
  console.log(lines.join('\n'));
  process.exitCode = errors.length === 0 ? 0 : 1;
}

try {
  main();
} catch (error) {
  if (error instanceof Refusal) {
    console.error(`Refused: ${error.message}`);
    process.exitCode = 2;
  } else {
    console.error(`Checker error: ${error.message}`);
    process.exitCode = 2;
  }
}
