#!/usr/bin/env node
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const keep = process.argv.includes('--keep');
if (process.argv.includes('-h') || process.argv.includes('--help')) {
  console.log(`Usage: node demo.mjs [--keep]

Run an end-to-end elegance-swarm demo in a temporary Git repository.
`);
  process.exit(0);
}

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'elegance-swarm-demo-'));

function writeRepoFile(relativePath, content) {
  const full = path.join(tmp, relativePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function runScript(script, args) {
  const result = spawnSync(process.execPath, [path.join(skillRoot, 'scripts', script), ...args], {
    encoding: 'utf8',
    cwd: tmp,
  });
  if (result.status !== 0) {
    if (result.stdout) process.stderr.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    throw new Error(`${script} failed with exit code ${result.status}`);
  }
  return result.stdout;
}

try {
  execFileSync('git', ['init', '-q', tmp], { stdio: 'ignore' });

  writeRepoFile(
    'src/legacy.js',
    `export function active() {
  return 1;
}

function unusedHelper() {
  return 2;
}

// Adds one to the value.
export function addOne(value) {
  return value + 1;
}

// Keep this note: callers rely on the error shape.
export function fail(message) {
  throw new Error(message);
}
`,
  );
  writeRepoFile(
    'web/App.vue',
    `<script setup>
import { computed } from 'vue'

const props = defineProps({ count: Number })
const doubled = computed(() => props.count * 2)
// The exposed count drives the parent's counter.
defineExpose({ doubled })
</script>

<template>
  <p>{{ doubled }}</p>
</template>
`,
  );
  writeRepoFile(
    'app/Service.php',
    `<?php
final class Service
{
    // Preserve this note: callers depend on the exception code.
    public function run(int $value): int
    {
        return $value + 1;
    }
}
`,
  );
  writeRepoFile('native/src/lib.rs', 'pub fn active(value: i32) -> i32 {\n    value + 1\n}\n');
  writeRepoFile(
    'native/Cargo.toml',
    `[package]
name = "demo-native"
version = "0.1.0"
edition = "2021"

[dependencies]
serde = "1"
`,
  );
  writeRepoFile(
    'styles/theme.css',
    `:root { color-scheme: light; }
/* Keep: fallback for older browsers. */
.card {
  color: black;
  color: var(--text);
}
`,
  );
  writeRepoFile('scripts/tool.sh', `#!/usr/bin/env bash
set -euo pipefail
printf '%s\\n' "ok"
`);
  writeRepoFile('scripts/tool.ps1', "Set-StrictMode -Version Latest\nWrite-Output 'ok'\n");
  writeRepoFile(
    'package.json',
    `${JSON.stringify({ name: 'demo', private: true, scripts: { test: 'node --test' } }, null, 2)}\n`,
  );
  writeRepoFile(
    'composer.json',
    `${JSON.stringify({ name: 'demo/example', type: 'project', require: { php: '^8.3' } }, null, 2)}\n`,
  );

  const runDir = path.join(tmp, '.elegance-swarm', 'runs', 'demo');
  runScript('scope.mjs', ['--root', tmp, '--out', path.join(runDir, 'scope.json')]);

  const findingsDir = path.join(runDir, 'findings');
  fs.mkdirSync(findingsDir, { recursive: true });
  const findings = [
    {
      id: 'demo-001',
      profile: 'js-ts',
      category: 'dead-code',
      risk: 'auto',
      decision: 'apply',
      file: 'src/legacy.js',
      line: 5,
      summary: 'Remove unused local helper',
      evidence: ['unusedHelper is not referenced in src/legacy.js or elsewhere in the repository'],
      rationale: 'The private helper has no callers and deletion keeps active behavior identical.',
      issue: null,
    },
    {
      id: 'demo-002',
      profile: 'js-ts',
      category: 'design-review',
      risk: 'confirm',
      decision: 'confirm',
      file: 'src/legacy.js',
      line: 10,
      summary: 'Review the numeric input contract of addOne',
      evidence: ['The expression value + 1 also concatenates strings.'],
      rationale: 'Do not change behavior. Confirm the intended input type before documenting it.',
      issue: null,
    },
    {
      id: 'demo-003',
      profile: 'css',
      category: 'comment',
      risk: 'never',
      decision: 'keep',
      file: 'styles/theme.css',
      line: 2,
      summary: 'Keep browser fallback comment',
      evidence: [
        'color: black before color: var(--text) is a fallback for browsers without custom properties',
        'The comment explains why the fallback exists',
      ],
      rationale: 'Removing the comment would hide compatibility context; preserve it.',
      issue: null,
    },
    {
      id: 'demo-004',
      profile: 'deps-rust',
      category: 'dependency',
      risk: 'confirm',
      decision: 'issue',
      file: 'native/Cargo.toml',
      line: 1,
      summary: 'Review potentially unused serde dependency',
      evidence: ['Cargo.toml lists serde but native/src/lib.rs contains no serde references.'],
      rationale: 'Dependency manifest changes require review and a dedicated verification pass, so do not apply them automatically.',
      issue: {
        title: 'Check whether the native crate needs serde',
        reason: 'Source search alone does not rule out conditional or generated uses.',
        suggestedAction: 'Confirm the dependency set with cargo test/clippy and remove unused entries in a dedicated change.',
        verification: 'Run cargo test and cargo clippy --all-targets after confirming the workspace dependency set.',
      },
    },
  ];

  for (const finding of findings) {
    fs.writeFileSync(path.join(findingsDir, `${finding.id}.json`), `${JSON.stringify(finding, null, 2)}\n`);
  }

  runScript('validate-findings.mjs', [findingsDir]);

  writeRepoFile(
    'src/legacy.js',
    `export function active() {
  return 1;
}

// Adds one to the value.
export function addOne(value) {
  return value + 1;
}

// Keep this note: callers rely on the error shape.
export function fail(message) {
  throw new Error(message);
}
`,
  );
  runScript('guard-diff.mjs', ['--root', tmp, '--scope', path.join(runDir, 'scope.json')]);
  runScript('report.mjs', [runDir]);

  process.stdout.write('Fixture demo: predefined findings, one scripted edit, no autonomous inspection.\n');
  process.stdout.write(fs.readFileSync(path.join(runDir, 'report.md'), 'utf8'));
  if (keep) {
    process.stdout.write(`\nDemo run directory: ${runDir}\n`);
  }
} catch (error) {
  console.error(`demo: ${error.message}`);
  process.exitCode = 1;
} finally {
  if (!keep) {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}
