#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { git, isExcluded, isTestFile, tryGit, validPath } from './lib.mjs';

function printHelp() {
  console.log(`Usage: node guard-diff.mjs --scope <scope.json> [options]

Verify that the working tree has no excluded, out-of-scope or deleted-test changes.

Options:
  --root <dir>     Git repository or directory inside it (default: cwd)
  --scope <file>   scope.json produced by scope.mjs (required)
  --json           Print machine-readable JSON
  --preflight      Reject existing changes before the first cleanup edit
  -h, --help       Show this help
`);
}

function parseArgs(argv) {
  const options = { root: process.cwd(), scope: undefined, json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '-h' || arg === '--help') {
      options.help = true;
    } else if (arg === '--preflight') {
      options.preflight = true;
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '--root' || arg === '--scope') {
      const value = argv[i + 1];
      if (!value || value.startsWith('--')) {
        throw new Error(`${arg} requires a value.`);
      }
      options[arg.slice(2)] = value;
      i += 1;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return options;
}

function parseStatusPorcelainZ(output) {
  const tokens = output.split('\0');
  const entries = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const token = tokens[i];
    if (!token || token.length < 4) continue;
    const status = token.slice(0, 2);
    entries.push({ status, file: token.slice(3) });
  }
  return entries;
}

function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`guard-diff: ${error.message}`);
    process.exit(2);
  }
  if (options.help) {
    printHelp();
    return;
  }
  if (!options.scope) {
    console.error('guard-diff: --scope is required.');
    process.exit(2);
  }

  const requestedRoot = path.resolve(options.root);
  if (!fs.existsSync(requestedRoot)) {
    console.error(`guard-diff: root does not exist: ${requestedRoot}`);
    process.exit(2);
  }
  let root;
  try {
    root = path.resolve(git(requestedRoot, ['rev-parse', '--show-toplevel']).trim());
  } catch {
    console.error(`guard-diff: not a Git repository: ${requestedRoot}`);
    process.exit(2);
  }

  const scopePath = path.isAbsolute(options.scope) ? options.scope : path.resolve(requestedRoot, options.scope);
  let scope;
  try {
    scope = JSON.parse(fs.readFileSync(scopePath, 'utf8'));
  } catch (error) {
    console.error(`guard-diff: cannot read scope file ${scopePath}: ${error.message}`);
    process.exit(1);
  }
  if (!scope || !Array.isArray(scope.changedFiles)) {
    console.error(`guard-diff: ${scopePath} must contain a changedFiles array.`);
    process.exit(1);
  }

  const head = tryGit(root, ['rev-parse', '--verify', 'HEAD^{commit}']);
  if (scope.root !== root || scope.head !== (head.ok ? head.output.trim() : null)
      || !scope.changedFiles.every(validPath)) {
    throw new Error('Invalid scope or repository/HEAD mismatch. Generate a fresh scope.');
  }
  const allowed = new Set(scope.changedFiles);
  let statusOutput;
  try {
    statusOutput = git(root, ['status', '--porcelain=v1', '-z', '--no-renames', '--untracked-files=all']);
  } catch (error) {
    console.error(`guard-diff: git status failed: ${error.message}`);
    process.exit(1);
  }
  const entries = parseStatusPorcelainZ(statusOutput);
  const violations = [];
  const seen = new Set();
  const changedPaths = [];

  const addViolation = (type, file, message) => {
    const key = `${type}:${file}`;
    if (seen.has(key)) return;
    seen.add(key);
    violations.push({ type, path: file, message });
  };

  for (const { status, file } of entries) {
    if (status === '??' && file.startsWith('.elegance-swarm/runs/')) continue;
    changedPaths.push(file);
    if (options.preflight) addViolation('dirty', file, 'review only; preserve existing changes');
    if (isExcluded(file)) {
      addViolation('excluded', file, 'excluded generated/vendor/lockfile path');
    } else if (!allowed.has(file)) {
      addViolation('out-of-scope', file, 'not listed in scope.changedFiles');
    }
    if (status.includes('D') && isTestFile(file)) {
      addViolation('test-deletion', file, 'test file deletion requires explicit confirmation');
    }
    if (/[TU]/.test(status) || fs.lstatSync(path.join(root, file), { throwIfNoEntry: false })?.isSymbolicLink()) {
      addViolation('unsafe', file, 'type change, conflict or symbolic link');
    }
  }

  const result = {
    ok: violations.length === 0,
    scope: path.relative(root, scopePath) || scopePath,
    changedPaths: [...new Set(changedPaths)].sort(),
    violations,
  };

  if (options.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else if (result.ok) {
    console.log(`guard-diff: OK (${result.changedPaths.length} changed path(s))`);
  } else {
    console.log(`guard-diff: ${violations.length} violation(s)`);
    for (const violation of violations) {
      console.log(`- [${violation.type}] ${violation.path}: ${violation.message}`);
    }
  }
  if (!result.ok) process.exit(1);
}

try {
  main();
} catch (error) {
  console.error(`guard-diff: ${error.message}`);
  process.exit(1);
}
