#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {
  git,
  isExcluded,
  loadProfiles,
  matchProfiles,
  matchesGlob,
  normalizeRel,
  tryGit,
} from './lib.mjs';

function printHelp() {
  console.log(`Usage: node scope.mjs [options] [base]

Detect changed files, ecosystem profiles and component/profile slices.

Options:
  --root <dir>   Git repository or directory inside it (default: cwd)
  --base <ref>   Base branch/commit (default: config.base, origin/HEAD, or HEAD)
  --out <file>   Write scope.json to file instead of stdout
  -h, --help     Show this help
`);
}

function parseArgs(argv) {
  const options = { root: process.cwd(), base: undefined, out: undefined, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '--root' || arg === '--base' || arg === '--out') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error(`${arg} requires a value.`);
      }
      options[arg.slice(2)] = value;
      i += 1;
    } else if (arg.startsWith('--')) {
      throw new Error(`Unknown option: ${arg}`);
    } else if (!options.base) {
      options.base = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  return options;
}

function readConfig(root) {
  const file = path.join(root, '.elegance-swarm.json');
  if (!fs.existsSync(file)) return {};
  let config;
  try {
    config = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`Invalid JSON in ${file}: ${error.message}`);
  }
  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    throw new Error(`${file} must contain a JSON object.`);
  }
  for (const field of ['include', 'exclude']) {
    if (config[field] !== undefined && (!Array.isArray(config[field]) || config[field].some((item) => typeof item !== 'string'))) {
      throw new Error(`${file}: ${field} must be an array of glob strings.`);
    }
  }
  if (config.base !== undefined && typeof config.base !== 'string') {
    throw new Error(`${file}: base must be a string.`);
  }
  if (config.limits !== undefined && (typeof config.limits !== 'object' || config.limits === null || Array.isArray(config.limits))) {
    throw new Error(`${file}: limits must be an object.`);
  }
  if (config.limits?.maxFiles !== undefined && (!Number.isInteger(config.limits.maxFiles) || config.limits.maxFiles < 1)) {
    throw new Error(`${file}: limits.maxFiles must be a positive integer.`);
  }
  return config;
}

function lineList(text) {
  return text
    .split(/\r?\n/)
    .map((line) => normalizeRel(line.trim()))
    .filter(Boolean);
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`scope: ${error.message}`);
    process.exit(2);
  }
  if (options.help) {
    printHelp();
    return;
  }

  const requestedRoot = path.resolve(options.root);
  if (!fs.existsSync(requestedRoot)) {
    console.error(`scope: root does not exist: ${requestedRoot}`);
    process.exit(2);
  }
  const rootResult = tryGit(requestedRoot, ['rev-parse', '--show-toplevel']);
  if (!rootResult.ok) {
    console.error(`scope: not a Git repository: ${requestedRoot}`);
    process.exit(2);
  }
  const root = path.resolve(rootResult.output.trim());
  let config;
  try {
    config = readConfig(root);
  } catch (error) {
    console.error(`scope: ${error.message}`);
    process.exit(2);
  }

  const headResult = tryGit(root, ['rev-parse', '--verify', 'HEAD^{commit}']);
  const hasHead = headResult.ok;
  const explicitBase = options.base ?? config.base;
  let baseRef = explicitBase;
  let baseCommit = null;
  if (baseRef) {
    const resolved = tryGit(root, ['rev-parse', '--verify', `${baseRef}^{commit}`]);
    if (!resolved.ok) {
      console.error(`scope: base ref not found: ${baseRef}`);
      process.exit(2);
    }
    baseCommit = resolved.output.trim();
  } else {
    const originHead = tryGit(root, ['rev-parse', '--verify', 'origin/HEAD^{commit}']);
    if (originHead.ok) {
      baseRef = 'origin/HEAD';
      baseCommit = originHead.output.trim();
    } else if (hasHead) {
      baseRef = 'HEAD';
      baseCommit = headResult.output.trim();
    }
  }

  let mergeBase = null;
  if (baseCommit) {
    if (hasHead) {
      const mb = tryGit(root, ['merge-base', baseCommit, 'HEAD']);
      mergeBase = mb.ok && mb.output.trim() ? mb.output.trim() : baseCommit;
    } else {
      mergeBase = baseCommit;
    }
  }

  const changed = new Set();
  if (mergeBase) {
    const diff = tryGit(root, ['diff', '--name-only', '--diff-filter=ACMR', mergeBase]);
    if (!diff.ok) {
      console.error(`scope: git diff failed: ${diff.stderr}`);
      process.exit(1);
    }
    for (const file of lineList(diff.output)) changed.add(file);
  } else {
    const cached = tryGit(root, ['ls-files', '--cached']);
    if (cached.ok) {
      for (const file of lineList(cached.output)) changed.add(file);
    }
  }
  const untracked = tryGit(root, ['ls-files', '--others', '--exclude-standard']);
  if (untracked.ok) {
    for (const file of lineList(untracked.output)) changed.add(file);
  }

  const include = config.include ?? [];
  const exclude = config.exclude ?? [];
  const maxFiles = config.limits?.maxFiles ?? 200;
  const profiles = loadProfiles();
  const changedFiles = [];
  const excluded = [];

  for (const file of [...changed].sort()) {
    const includeOk = include.length === 0 || include.some((pattern) => matchesGlob(file, pattern));
    if (!includeOk || isExcluded(file, exclude)) {
      excluded.push(file);
    } else {
      changedFiles.push(file);
    }
  }

  if (changedFiles.length > maxFiles) {
    console.error(
      `scope: ${changedFiles.length} files exceed limits.maxFiles (${maxFiles}); narrow include/exclude or raise the limit intentionally.`,
    );
    process.exit(1);
  }

  const slicesByKey = new Map();
  const matchedProfiles = new Set();
  const unprofiled = [];
  for (const file of changedFiles) {
    const names = matchProfiles(profiles, file);
    if (names.length === 0) {
      unprofiled.push(file);
      continue;
    }
    const component = file.includes('/') ? file.split('/')[0] : '.';
    for (const profile of names) {
      matchedProfiles.add(profile);
      const key = `${component}:${profile}`;
      if (!slicesByKey.has(key)) {
        slicesByKey.set(key, { id: key, component, profile, files: [] });
      }
      slicesByKey.get(key).files.push(file);
    }
  }
  const slices = [...slicesByKey.values()]
    .map((slice) => ({ ...slice, files: slice.files.sort() }))
    .sort((a, b) => a.id.localeCompare(b.id));
  const profileNames = [...matchedProfiles].sort();
  const checkHints = [
    ...new Set(profileNames.flatMap((profile) => profiles[profile].checkHints ?? [])),
  ];

  const scope = {
    root,
    base: baseRef ?? null,
    baseCommit,
    mergeBase,
    generatedAt: new Date().toISOString(),
    changedFiles,
    excluded,
    unprofiled,
    profiles: profileNames,
    slices,
    checkHints,
  };

  const json = `${JSON.stringify(scope, null, 2)}\n`;
  if (options.out) {
    const outPath = path.isAbsolute(options.out) ? options.out : path.join(root, options.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, json);
    console.log(
      `scope: wrote ${path.relative(root, outPath)} (${changedFiles.length} file(s), ${slices.length} slice(s), ${profileNames.length} profile(s))`,
    );
  } else {
    process.stdout.write(json);
  }
}

try {
  main();
} catch (error) {
  console.error(`scope: ${error.message}`);
  process.exit(1);
}
