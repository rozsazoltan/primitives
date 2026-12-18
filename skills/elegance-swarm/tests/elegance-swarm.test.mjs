import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  isExcluded,
  isTestFile,
  loadProfiles,
  matchProfiles,
  validateFinding,
} from '../scripts/lib.mjs';

const skillRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scriptsDir = path.join(skillRoot, 'scripts');

function tempDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'elegance-swarm-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function writeFile(root, relativePath, content = '') {
  const full = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
  return full;
}

function runScript(script, args, options = {}) {
  return spawnSync(process.execPath, [path.join(scriptsDir, script), ...args], {
    encoding: 'utf8',
    ...options,
  });
}

test('profiles match files across ecosystems and exclude generated paths', () => {
  const profiles = loadProfiles();
  assert.deepEqual(matchProfiles(profiles, 'src/app.ts'), ['js-ts']);
  assert.deepEqual(matchProfiles(profiles, 'web/App.vue'), ['vue']);
  assert.deepEqual(matchProfiles(profiles, 'app/Service.php'), ['php']);
  assert.deepEqual(matchProfiles(profiles, 'native/src/lib.rs'), ['rust']);
  assert.deepEqual(matchProfiles(profiles, 'styles/theme.css'), ['css']);
  assert.deepEqual(matchProfiles(profiles, 'scripts/tool.sh'), ['shell']);
  assert.deepEqual(matchProfiles(profiles, 'scripts/tool.ps1'), ['powershell']);
  assert.deepEqual(matchProfiles(profiles, 'package.json'), ['deps-js']);
  assert.deepEqual(matchProfiles(profiles, 'composer.json'), ['deps-php']);
  assert.deepEqual(matchProfiles(profiles, 'native/Cargo.toml'), ['deps-rust']);
  assert.deepEqual(matchProfiles(profiles, 'README.md'), []);

  assert.ok(isExcluded('node_modules/pkg/index.js'));
  assert.ok(isExcluded('packages/a/node_modules/pkg/index.js'));
  assert.ok(isExcluded('vendor/autoload.php'));
  assert.ok(isExcluded('target/debug/app'));
  assert.ok(isExcluded('native/Cargo.lock'));
  assert.ok(isExcluded('composer.lock'));
  assert.ok(isExcluded('package-lock.json'));
  assert.ok(isExcluded('assets/app.min.js'));
  assert.ok(!isExcluded('src/app.ts'));
});

test('test-file detection covers common naming conventions', () => {
  assert.equal(isTestFile('src/app.test.ts'), true);
  assert.equal(isTestFile('src/app.spec.js'), true);
  assert.equal(isTestFile('tests/app.ts'), true);
  assert.equal(isTestFile('__tests__/app.tsx'), true);
  assert.equal(isTestFile('tests/Feature/UserTest.php'), true);
  assert.equal(isTestFile('src/latest.ts'), false);
  assert.equal(isTestFile('src/contest.js'), false);
});

test('finding validation enforces risk and decision rules', () => {
  const profiles = loadProfiles();
  const base = {
    id: 'f-1',
    profile: 'js-ts',
    category: 'dead-code',
    risk: 'auto',
    decision: 'apply',
    file: 'src/a.js',
    line: 1,
    summary: 'Remove dead helper',
    evidence: ['No references remain in the repository'],
    rationale: 'Private helper has no callers.',
    issue: null,
  };

  assert.deepEqual(validateFinding(base, profiles), []);
  for (const change of [
    { file: 'C:/src/a.js' }, { file: 'src\\a.js' }, { file: 'src/./a.js' },
    { file: 'vendor/a.js' }, { file: 'src/a.test.js' }, { file: 'a.php' },
    { file: 'package.json', profile: 'deps-js' }, { category: 'naming' },
    { category: 'dependency' }, { category: 'test' }, { decision: 'confirm' },
  ]) {
    assert.ok(validateFinding({ ...base, ...change }, profiles).length, JSON.stringify(change));
  }
  assert.ok(
    validateFinding({ ...base, risk: 'confirm' }, profiles).some((error) =>
      error.includes('decision "apply" requires risk "auto"'),
    ),
  );
  assert.deepEqual(validateFinding({ ...base, decision: 'keep', risk: 'never', profile: 'css', file: 'a.css', category: 'comment' }, profiles), []);
  assert.ok(
    validateFinding({ ...base, decision: 'confirm', risk: 'never' }, profiles).some((error) =>
      error.includes('decision "confirm" cannot use risk "never"'),
    ),
  );
  assert.ok(
    validateFinding({ ...base, decision: 'issue' }, profiles).some((error) => error.includes('issue object')),
  );
  assert.ok(
    validateFinding({ ...base, profile: 'unknown' }, profiles).some((error) => error.includes('profile must be one of')),
  );
  assert.ok(
    validateFinding({ ...base, file: '../secret.js' }, profiles).some((error) => error.includes('".."')),
  );
  assert.ok(
    validateFinding({ ...base, evidence: [] }, profiles).some((error) => error.includes('evidence must be')),
  );
});

test('scope.mjs detects profiles, slices and exclusions in a fresh repository', (t) => {
  const repo = tempDir(t);
  execFileSync('git', ['init', '-q', repo], { stdio: 'ignore' });
  writeFile(repo, 'src/a.js', 'export const a = 1;\n');
  writeFile(repo, 'styles/a.css', '.a { color: red; }\n');
  writeFile(repo, 'package.json', '{}\n');
  writeFile(repo, 'package-lock.json', '{}\n');
  writeFile(repo, 'README.md', '# Demo\n');
  const out = path.join(repo, '.elegance-swarm', 'runs', 'test', 'scope.json');

  const result = runScript('scope.mjs', ['--root', repo, '--out', out], { cwd: repo });
  assert.equal(result.status, 0, result.stderr);
  const scope = JSON.parse(fs.readFileSync(out, 'utf8'));

  assert.deepEqual(scope.profiles, ['css', 'deps-js', 'js-ts']);
  assert.deepEqual(scope.slices.map((slice) => slice.id), ['.:deps-js', 'src:js-ts', 'styles:css']);
  assert.equal(scope.slices.find((slice) => slice.id.startsWith('src:')).files[0], 'src/a.js');
  assert.ok(scope.changedFiles.includes('src/a.js'));
  assert.ok(!scope.changedFiles.includes('package-lock.json'));
  assert.ok(scope.excluded.includes('package-lock.json'));
  assert.deepEqual(scope.unprofiled, ['README.md']);
});

test('scope preserves Git names and guard rejects stale scopes and nested artifacts', (t) => {
  const repo = tempDir(t);
  execFileSync('git', ['init', '-q', repo]);
  const name = ' árvíz.js';
  writeFile(repo, name, 'export const value = 1;');
  execFileSync('git', ['-C', repo, 'add', '--', name]);
  writeFile(repo, 'src/ő.js');
  writeFile(repo, 'bun.lock');
  writeFile(repo, 'generated/a.js');
  if (process.platform !== 'win32') fs.symlinkSync(name, path.join(repo, 'link.js'));
  const out = '.elegance-swarm/runs/test/scope.json';
  const result = runScript('scope.mjs', ['--root', repo, '--out', out]);
  assert.equal(result.status, 0, result.stderr);
  const scope = JSON.parse(fs.readFileSync(path.join(repo, out)));
  assert.deepEqual(scope.changedFiles, [name, 'src/ő.js']);
  const guard = () => runScript('guard-diff.mjs', ['--root', repo, '--scope', out]);
  writeFile(repo, 'pkg/.elegance-swarm/runs/hidden.js');
  assert.match(guard().stdout, /\[excluded\] pkg\/\.elegance-swarm/);
  writeFile(repo, out, JSON.stringify({ ...scope, head: 'stale' }));
  assert.match(guard().stderr, /HEAD mismatch/);
});

test('scope.mjs honors project include/exclude config', (t) => {
  const repo = tempDir(t);
  execFileSync('git', ['init', '-q', repo], { stdio: 'ignore' });
  writeFile(repo, '.elegance-swarm.json', JSON.stringify({ include: ['src/**'], exclude: ['src/generated/**'] }));
  writeFile(repo, 'src/keep.js', 'export const keep = 1;\n');
  writeFile(repo, 'src/generated/out.js', 'export const out = 1;\n');
  writeFile(repo, 'docs/readme.md', '# ignored\n');

  const result = runScript('scope.mjs', ['--root', repo], { cwd: repo });
  assert.equal(result.status, 0, result.stderr);
  const scope = JSON.parse(result.stdout);
  assert.deepEqual(scope.changedFiles, ['src/keep.js']);
  assert.ok(scope.excluded.includes('src/generated/out.js'));
  assert.ok(scope.excluded.includes('docs/readme.md'));
  assert.deepEqual(scope.profiles, ['js-ts']);
});

test('validate-findings.mjs accepts valid files and reports invalid or duplicate findings', (t) => {
  const dir = tempDir(t);
  const valid = {
    id: 'f-1',
    profile: 'js-ts',
    category: 'dead-code',
    risk: 'auto',
    decision: 'apply',
    file: 'src/a.js',
    summary: 'Remove dead helper',
    evidence: ['No references remain'],
    rationale: 'Private helper has no callers.',
    issue: null,
  };
  writeFile(dir, 'valid.json', JSON.stringify(valid));

  const ok = runScript('validate-findings.mjs', [dir]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /1 finding\(s\), 1 valid, 0 invalid/);

  writeFile(dir, 'invalid.json', JSON.stringify({ ...valid, id: 'f-2', risk: 'confirm' }));
  const bad = runScript('validate-findings.mjs', [dir]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /decision "apply" requires risk "auto"/);

  fs.rmSync(path.join(dir, 'invalid.json'));
  writeFile(dir, 'duplicate.json', JSON.stringify(valid));
  const duplicate = runScript('validate-findings.mjs', [dir]);
  assert.equal(duplicate.status, 1);
  assert.match(duplicate.stderr, /Duplicate id "f-1"/);
});

test('guard-diff.mjs catches out-of-scope, excluded and deleted-test changes', (t) => {
  const repo = tempDir(t);
  execFileSync('git', ['init', '-q', repo], { stdio: 'ignore' });
  const scopeRelative = path.join('.elegance-swarm', 'runs', 'demo', 'scope.json');
  writeFile(repo, scopeRelative, JSON.stringify({ root: fs.realpathSync(repo), head: null, changedFiles: ['src/a.js'] }));
  writeFile(repo, 'src/a.js', 'export const a = 1;\n');
  writeFile(repo, 'notes.txt', 'outside scope\n');

  let result = runScript('guard-diff.mjs', ['--root', repo, '--scope', scopeRelative]);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /\[out-of-scope\] notes\.txt/);
  assert.doesNotMatch(result.stdout, /\[out-of-scope\] src\/a\.js/);

  fs.rmSync(path.join(repo, 'notes.txt'));
  let pass = runScript('guard-diff.mjs', ['--root', repo, '--scope', scopeRelative]);
  assert.equal(pass.status, 0, pass.stdout + pass.stderr);
  assert.match(pass.stdout, /guard-diff: OK/);
  const dirty = runScript('guard-diff.mjs', ['--root', repo, '--scope', scopeRelative, '--preflight']);
  assert.equal(dirty.status, 1);
  assert.match(dirty.stdout, /\[dirty\] src\/a.js/);

  writeFile(repo, 'native/Cargo.lock', 'lock\n');
  result = runScript('guard-diff.mjs', ['--root', repo, '--scope', scopeRelative]);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /\[excluded\] native\/Cargo\.lock/);

  fs.rmSync(path.join(repo, 'native/Cargo.lock'));
  writeFile(repo, 'src/a.test.js', 'test\n');
  execFileSync('git', ['-C', repo, 'add', 'src/a.test.js'], { stdio: 'ignore' });
  fs.rmSync(path.join(repo, 'src/a.test.js'));
  result = runScript('guard-diff.mjs', ['--root', repo, '--scope', scopeRelative]);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /\[test-deletion\] src\/a\.test\.js/);
});

test('report.mjs writes report.md, issues.md and issues.json', (t) => {
  const runDir = tempDir(t);
  writeFile(runDir, 'scope.json', JSON.stringify({
    changedFiles: ['src/a.js', 'styles/a.css', 'package.json'],
    excluded: [],
    unprofiled: [],
    base: 'origin/master',
    mergeBase: 'abc123',
    profiles: ['js-ts'],
    slices: [{ id: 'src:js-ts', component: 'src', profile: 'js-ts', files: ['src/a.js'] }],
    checkHints: ['pnpm test'],
  }));
  const findingsDir = path.join(runDir, 'findings');
  writeFile(findingsDir, '001.json', JSON.stringify({
    id: 'f-1',
    profile: 'js-ts',
    category: 'dead-code',
    risk: 'auto',
    decision: 'apply',
    file: 'src/a.js',
    line: 4,
    summary: 'Remove dead helper',
    evidence: ['No references remain'],
    rationale: 'Private helper has no callers.',
    issue: null,
  }));
  writeFile(findingsDir, '002.json', JSON.stringify({
    id: 'f-2',
    profile: 'css',
    category: 'comment',
    risk: 'never',
    decision: 'keep',
    file: 'styles/a.css',
    line: 2,
    summary: 'Keep fallback comment',
    evidence: ['The comment explains a browser fallback'],
    rationale: 'Removing it would hide compatibility context.',
    issue: null,
  }));
  writeFile(findingsDir, '003.json', JSON.stringify({
    id: 'f-3',
    profile: 'deps-js',
    category: 'dependency',
    risk: 'confirm',
    decision: 'issue',
    file: 'package.json',
    summary: 'Review unused dependency',
    evidence: ['Dependency has no static imports'],
    rationale: 'Dependency changes need owner review.',
    issue: {
      title: 'Review dependency usage',
      reason: 'Possible unused dependency needs confirmation.',
      suggestedAction: 'Confirm usage in scripts and config, then remove in a dedicated change.',
      verification: 'Run the test suite and build after removing the dependency.',
    },
  }));

  const result = runScript('report.mjs', [runDir]);
  assert.equal(result.status, 0, result.stderr);
  const report = fs.readFileSync(path.join(runDir, 'report.md'), 'utf8');
  const issuesMd = fs.readFileSync(path.join(runDir, 'issues.md'), 'utf8');
  const issuesJson = JSON.parse(fs.readFileSync(path.join(runDir, 'issues.json'), 'utf8'));

  assert.match(report, /# Elegance swarm report/);
  assert.match(report, /### Proposed automatic edits \(1\)/);
  assert.doesNotMatch(report, /### Applied/);
  assert.match(report, /### Needs confirmation \(0\)/);
  assert.match(report, /### Kept \(1\)/);
  assert.match(report, /### Follow-up issues \(1\)/);
  assert.match(report, /\*\*f-1\*\*/);
  assert.match(report, /pnpm test/);
  assert.match(issuesMd, /## 1\. Review dependency usage/);
  assert.equal(issuesJson.length, 1);
  assert.equal(issuesJson[0].findingId, 'f-3');
  assert.equal(issuesJson[0].profile, 'deps-js');
  const first = JSON.parse(fs.readFileSync(path.join(findingsDir, '001.json')));
  writeFile(findingsDir, '004.json', JSON.stringify(first));
  assert.match(runScript('report.mjs', [runDir]).stderr, /Duplicate id/);
  writeFile(findingsDir, '004.json', JSON.stringify({ ...first, id: 'outside', file: 'other.js' }));
  assert.match(runScript('report.mjs', [runDir]).stderr, /outside scope/);
});

test('demo.mjs runs end-to-end in a temporary Git repository', () => {
  const result = spawnSync(process.execPath, [path.join(scriptsDir, 'demo.mjs')], {
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /^# Elegance swarm report/m);
  assert.match(result.stdout, /demo-001/);
  assert.match(result.stdout, /demo-004/);
  assert.match(result.stdout, /### Proposed automatic edits \(1\)/);
  assert.match(result.stdout, /### Follow-up issues \(1\)/);
});
