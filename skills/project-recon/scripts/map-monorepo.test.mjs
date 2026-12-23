import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('./map-monorepo.mjs', import.meta.url));
const MAX_MANIFEST_BYTES = 256 * 1024;

function compareStrings(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function makeBase(prefix) {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function writeFile(root, relPath, content) {
  const absPath = path.join(root, relPath);
  fs.mkdirSync(path.dirname(absPath), { recursive: true });
  fs.writeFileSync(absPath, content);
  return absPath;
}

function writeJson(root, relPath, value) {
  return writeFile(root, relPath, `${JSON.stringify(value, null, 2)}\n`);
}

function runCli(args, options = {}) {
  return spawnSync(process.execPath, [SCRIPT, ...args], {
    cwd: options.cwd ?? process.cwd(),
    encoding: 'utf8',
    env: { ...process.env, ...(options.env ?? {}) },
  });
}

function runJson(fixture, extraArgs = []) {
  const result = runCli(['--root', fixture, '--json', ...extraArgs]);
  assert.equal(result.status, 0, result.stderr);
  return { result, data: JSON.parse(result.stdout) };
}

function recommendationsBySkill(data) {
  return Object.fromEntries(data.recommendations.map((item) => [item.skill, item]));
}

function findPackage(data, pkgPath, kind) {
  return data.packages.find((pkg) => pkg.path === pkgPath && (!kind || pkg.kind === kind));
}

function snapshotTree(root) {
  const snapshot = {};
  const walk = (absPath, relPath) => {
    const stat = fs.lstatSync(absPath);
    if (stat.isSymbolicLink()) {
      snapshot[relPath] = { type: 'symlink', target: fs.readlinkSync(absPath) };
      return;
    }
    if (stat.isDirectory()) {
      snapshot[relPath] = { type: 'dir' };
      for (const name of fs.readdirSync(absPath).sort(compareStrings)) {
        walk(path.join(absPath, name), relPath === '.' ? name : `${relPath}/${name}`);
      }
      return;
    }
    if (stat.isFile()) {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(absPath)).digest('hex');
      snapshot[relPath] = {
        type: 'file',
        mode: stat.mode,
        size: stat.size,
        mtimeMs: stat.mtimeMs,
        sha256: hash,
      };
    }
  };
  walk(root, '.');
  return snapshot;
}

test('maps a mixed monorepo with deterministic sorted JSON and Markdown', () => {
  const base = makeBase('project-recon-mixed-');
  const fixture = path.join(base, 'mixed-repo');
  fs.mkdirSync(fixture, { recursive: true });

  try {
    writeJson(fixture, 'package.json', {
      name: 'mixed-mono',
      private: true,
      workspaces: ['packages/*', 'apps/*'],
      scripts: {
        test: 'pnpm -r test',
        deploy: 'echo DEPLOY_SECRET',
      },
      devDependencies: {
        typescript: '^5.0.0',
      },
    });
    writeFile(
      fixture,
      'pnpm-workspace.yaml',
      "packages:\n  - 'packages/*'\n  - \"apps/*\"\ncatalog:\n  secretToken: PNPM_WORKSPACE_SECRET\n",
    );
    writeFile(fixture, 'pnpm-lock.yaml', 'lockfileVersion: 9\nsecret: LOCKFILE_SECRET\n');
    writeFile(fixture, 'composer.lock', '{"secret":"COMPOSER_LOCK_SECRET"}\n');
    writeFile(fixture, 'Cargo.lock', '# CARGO_LOCK_SECRET\n');
    writeFile(
      fixture,
      'Cargo.toml',
      '[workspace]\nresolver = "2"\nmembers = [\n  "crates/*",\n]\n',
    );

    writeJson(fixture, 'packages/web/package.json', {
      name: 'web',
      scripts: {
        'test:unit': 'vitest run --secret SCRIPT_SECRET_WEB',
        build: 'vite build --mode SECRET_MODE',
      },
      dependencies: {
        vue: '^3.5.0',
      },
      devDependencies: {
        typescript: '^5.6.0',
        vite: '^7.0.0',
        vitest: '^3.0.0',
      },
    });
    writeFile(fixture, 'packages/web/tsconfig.json', '{"compilerOptions":{"secret":"CONFIG_SECRET"}}\n');
    writeFile(fixture, 'packages/web/vitest.config.ts', '// CONFIG_SECRET\n');
    writeFile(fixture, 'packages/web/vite.config.ts', '// CONFIG_SECRET\n');
    writeFile(fixture, 'packages/web/src/main.ts', '// SOURCE_SECRET_WEB\n');

    writeJson(fixture, 'packages/lib/package.json', {
      name: 'ui-lib',
      scripts: {
        test: 'vitest run',
      },
      devDependencies: {
        typescript: '^5.6.0',
        vite: '^7.0.0',
        vitest: '^3.0.0',
      },
    });
    writeFile(fixture, 'packages/lib/tsconfig.json', '{}\n');
    writeFile(fixture, 'packages/lib/vite.config.ts', '// CONFIG_SECRET\n');

    writeJson(fixture, 'apps/api/composer.json', {
      name: 'acme/api',
      require: {
        php: '^8.4',
        'laravel/framework': '^13.0',
      },
      'require-dev': {
        'pestphp/pest': '^5.0',
        'phpunit/phpunit': '^12.0',
      },
      scripts: {
        test: 'pest --colors=always --secret COMPOSER_SCRIPT_SECRET',
        deploy: 'echo COMPOSER_DEPLOY_SECRET',
      },
      extra: {
        secret: 'COMPOSER_EXTRA_SECRET',
      },
    });
    writeFile(fixture, 'apps/api/artisan', '// ARTISAN_SECRET\n');
    writeFile(fixture, 'apps/api/phpunit.xml.dist', '<!-- PHPUNIT_CONFIG_SECRET -->\n');

    writeFile(
      fixture,
      'crates/core/Cargo.toml',
      '[package]\nname = "core-crate"\nversion = "0.1.0"\nedition = "2021"\n\n[dependencies]\nserde = { version = "1.0", features = ["derive"] }\n\n[dev-dependencies]\nproptest = "1.0"\n',
    );
    writeFile(fixture, 'crates/core/src/lib.rs', '// SOURCE_SECRET_RUST\n');

    const { result, data } = runJson(fixture);
    assert.equal(result.status, 0);
    assert.equal(result.stderr, '');
    assert.equal(data.schemaVersion, 1);
    assert.deepEqual(Object.keys(data), [
      'schemaVersion',
      'repository',
      'packages',
      'recommendations',
      'warnings',
      'limits',
    ]);

    assert.deepEqual(data.repository, {
      root: '.',
      name: 'mixed-repo',
      packageManagers: [
        { name: 'cargo', evidence: 'Cargo.lock' },
        { name: 'composer', evidence: 'composer.lock' },
        { name: 'pnpm', evidence: 'pnpm-lock.yaml' },
      ],
      workspaces: [
        { source: 'Cargo.toml', patterns: ['crates/*'] },
        { source: 'package.json', patterns: ['packages/*', 'apps/*'] },
        { source: 'pnpm-workspace.yaml', patterns: ['packages/*', 'apps/*'] },
      ],
      languages: ['javascript', 'php', 'rust', 'typescript'],
    });

    assert.deepEqual(
      data.packages.map((pkg) => `${pkg.path}:${pkg.kind}`),
      [
        '.:cargo-workspace',
        '.:node-workspace',
        'apps/api:composer-package',
        'crates/core:cargo-crate',
        'packages/lib:node-package',
        'packages/web:node-package',
      ],
    );

    const rootNode = findPackage(data, '.', 'node-workspace');
    assert.equal(rootNode.name, 'mixed-mono');
    assert.equal(rootNode.manifest, 'package.json');
    assert.deepEqual(rootNode.languages, ['javascript', 'typescript']);
    assert.deepEqual(rootNode.frameworks, []);
    assert.deepEqual(rootNode.testRunners, []);
    assert.deepEqual(rootNode.testScripts, ['test']);
    assert.deepEqual(rootNode.signals, [
      'dependency:typescript',
      'manifest:package.json',
      'test-script:test',
    ]);

    const rootCargo = findPackage(data, '.', 'cargo-workspace');
    assert.equal(rootCargo.name, 'mixed-repo');
    assert.equal(rootCargo.manifest, 'Cargo.toml');
    assert.deepEqual(rootCargo.languages, ['rust']);
    assert.deepEqual(rootCargo.frameworks, []);
    assert.deepEqual(rootCargo.testRunners, ['rust-builtin']);
    assert.deepEqual(rootCargo.testScripts, []);
    assert.deepEqual(rootCargo.signals, ['manifest:Cargo.toml']);

    const web = findPackage(data, 'packages/web', 'node-package');
    assert.equal(web.name, 'web');
    assert.equal(web.manifest, 'package.json');
    assert.deepEqual(web.languages, ['javascript', 'typescript']);
    assert.deepEqual(web.frameworks, ['vue']);
    assert.deepEqual(web.testRunners, ['vitest']);
    assert.deepEqual(web.testScripts, ['test:unit']);
    assert.deepEqual(web.signals, [
      'config:tsconfig.json',
      'config:vite.config.ts',
      'config:vitest.config.ts',
      'dependency:typescript',
      'dependency:vite',
      'dependency:vitest',
      'dependency:vue',
      'manifest:package.json',
      'script-hint:vitest',
      'test-script:test:unit',
    ]);

    const lib = findPackage(data, 'packages/lib', 'node-package');
    assert.equal(lib.name, 'ui-lib');
    assert.deepEqual(lib.languages, ['javascript', 'typescript']);
    assert.deepEqual(lib.frameworks, []);
    assert.deepEqual(lib.testRunners, ['vitest']);
    assert.deepEqual(lib.testScripts, ['test']);
    assert.deepEqual(lib.signals, [
      'config:tsconfig.json',
      'config:vite.config.ts',
      'dependency:typescript',
      'dependency:vite',
      'dependency:vitest',
      'manifest:package.json',
      'script-hint:vitest',
      'test-script:test',
    ]);

    const api = findPackage(data, 'apps/api', 'composer-package');
    assert.equal(api.name, 'acme/api');
    assert.deepEqual(api.languages, ['php']);
    assert.deepEqual(api.frameworks, ['laravel']);
    assert.deepEqual(api.testRunners, ['pest', 'phpunit']);
    assert.deepEqual(api.testScripts, ['test']);
    assert.deepEqual(api.signals, [
      'config:phpunit.xml.dist',
      'dependency:laravel/framework',
      'dependency:pestphp/pest',
      'dependency:phpunit/phpunit',
      'file:artisan',
      'manifest:composer.json',
      'script-hint:pest',
      'test-script:test',
    ]);

    const crate = findPackage(data, 'crates/core', 'cargo-crate');
    assert.equal(crate.name, 'core-crate');
    assert.deepEqual(crate.languages, ['rust']);
    assert.deepEqual(crate.frameworks, []);
    assert.deepEqual(crate.testRunners, ['proptest', 'rust-builtin']);
    assert.deepEqual(crate.testScripts, []);
    assert.deepEqual(crate.signals, ['dependency:proptest', 'manifest:Cargo.toml']);

    for (const pkg of data.packages) {
      for (const key of ['languages', 'frameworks', 'testRunners', 'testScripts', 'signals']) {
        assert.deepEqual(pkg[key], [...pkg[key]].sort(compareStrings), `${pkg.path} ${key}`);
      }
    }
    const packageSortKeys = data.packages.map((pkg) => [pkg.path, pkg.kind, pkg.manifest, pkg.name]);
    assert.deepEqual(
      packageSortKeys,
      [...packageSortKeys].sort((a, b) =>
        compareStrings(a[0], b[0])
        || compareStrings(a[1], b[1])
        || compareStrings(a[2], b[2])
        || compareStrings(a[3], b[3])),
    );

    const expectedSkills = [
      'javascript-typescript',
      'vue',
      'laravel',
      'rust',
      'vitest',
      'pestphp',
      'rust-testing',
      'architecture-designer',
    ].sort(compareStrings);
    assert.deepEqual(data.recommendations.map((item) => item.skill), expectedSkills);
    assert.deepEqual(data.recommendations.map((item) => item.skill), [...expectedSkills].sort(compareStrings));
    assert.ok(!data.recommendations.some((item) => item.skill === 'project-recon'));

    const bySkill = recommendationsBySkill(data);
    assert.deepEqual(bySkill['javascript-typescript'].affectedPackages, ['.', 'packages/lib', 'packages/web']);
    assert.deepEqual(bySkill.vue.affectedPackages, ['packages/web']);
    assert.deepEqual(bySkill.laravel.affectedPackages, ['apps/api']);
    assert.deepEqual(bySkill.rust.affectedPackages, ['.', 'crates/core']);
    assert.deepEqual(bySkill.vitest.affectedPackages, ['packages/lib', 'packages/web']);
    assert.deepEqual(bySkill.pestphp.affectedPackages, ['apps/api']);
    assert.deepEqual(bySkill['rust-testing'].affectedPackages, ['.', 'crates/core']);
    assert.deepEqual(bySkill['architecture-designer'].affectedPackages, [
      '.',
      'apps/api',
      'crates/core',
      'packages/lib',
      'packages/web',
    ]);
    for (const recommendation of data.recommendations) {
      assert.ok(recommendation.reasons.length > 0);
      assert.deepEqual(recommendation.reasons, [...recommendation.reasons].sort(compareStrings));
      assert.deepEqual(recommendation.affectedPackages, [...recommendation.affectedPackages].sort(compareStrings));
    }

    assert.deepEqual(data.warnings, []);
    assert.equal(data.limits.maxDepth, 4);
    assert.ok(data.limits.directoriesScanned > 0);
    assert.ok(data.limits.entriesScanned > 0);
    assert.equal(data.limits.truncated, false);
    assert.equal(data.limits.symlinksSkipped, 0);

    const second = runCli(['--root', fixture, '--json']);
    assert.equal(second.status, 0);
    assert.equal(second.stdout, result.stdout);

    const markdown = runCli(['--root', fixture]);
    const markdownAgain = runCli(['--root', fixture]);
    assert.equal(markdown.status, 0);
    assert.equal(markdownAgain.status, 0);
    assert.equal(markdown.stdout, markdownAgain.stdout);
    assert.match(markdown.stdout, /^# Project reconnaissance map/m);
    assert.match(markdown.stdout, /## Packages/);
    assert.match(markdown.stdout, /## Recommendations/);
    assert.match(markdown.stdout, /## Warnings and limits/);
    assert.match(markdown.stdout, /packages\/web/);
    assert.match(markdown.stdout, /vitest/);
    assert.match(markdown.stdout, /truncated false/);

    const secrets = [
      'LOCKFILE_SECRET',
      'COMPOSER_LOCK_SECRET',
      'CARGO_LOCK_SECRET',
      'PNPM_WORKSPACE_SECRET',
      'SCRIPT_SECRET_WEB',
      'SECRET_MODE',
      'CONFIG_SECRET',
      'SOURCE_SECRET_WEB',
      'SOURCE_SECRET_RUST',
      'COMPOSER_SCRIPT_SECRET',
      'COMPOSER_DEPLOY_SECRET',
      'COMPOSER_EXTRA_SECRET',
      'ARTISAN_SECRET',
      'PHPUNIT_CONFIG_SECRET',
      'DEPLOY_SECRET',
    ];
    const commandFragments = [
      'vitest run',
      'pest --colors',
      '--colors=always',
      'pnpm -r test',
      'echo DEPLOY_SECRET',
      '--secret',
    ];
    for (const output of [result.stdout, markdown.stdout]) {
      assert.ok(!output.includes(fixture), 'absolute fixture path leaked');
      assert.ok(!output.includes(base), 'absolute base path leaked');
      for (const secret of secrets) assert.ok(!output.includes(secret), `secret leaked: ${secret}`);
      for (const fragment of commandFragments) {
        assert.ok(!output.includes(fragment), `command value leaked: ${fragment}`);
      }
    }
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test('skips symlinks and sensitive files without modifying the repository', () => {
  const base = makeBase('project-recon-safety-');
  const fixture = path.join(base, 'repo');
  const outside = path.join(base, 'outside');
  fs.mkdirSync(fixture, { recursive: true });
  fs.mkdirSync(outside, { recursive: true });

  try {
    writeJson(fixture, 'package.json', {
      name: 'safe-root',
      description: 'MANIFEST_EXTRA_SECRET',
      customSecret: 'CUSTOM_FIELD_SECRET',
      scripts: {
        test: 'vitest run --token TEST_SCRIPT_SECRET',
        deploy: 'deploy --token DEPLOY_SCRIPT_SECRET',
      },
      devDependencies: {
        vitest: '^3.0.0',
      },
    });
    writeFile(fixture, '.env', 'ENV_SECRET_SENTINEL=1\n');
    writeFile(fixture, '.env.local', 'ENV_LOCAL_SECRET_SENTINEL=1\n');
    writeFile(fixture, 'credentials.json', '{"token":"CREDENTIAL_SECRET_SENTINEL"}\n');
    writeFile(fixture, 'private-key.pem', 'KEY_SECRET_SENTINEL\n');
    writeFile(fixture, 'src/app.ts', '// SOURCE_SECRET_SENTINEL\n');
    writeFile(fixture, 'package-lock.json', 'LOCKFILE_SECRET_SENTINEL\n');
    writeJson(fixture, 'node_modules/pkg/package.json', { name: 'node-modules-secret' });
    writeJson(fixture, 'dist/package.json', { name: 'dist-secret' });
    writeJson(fixture, '.hidden/package.json', { name: 'hidden-secret' });
    writeJson(fixture, 'vendor/pkg/composer.json', { name: 'vendor-secret' });

    writeJson(outside, 'package.json', {
      name: 'outside-secret',
      scripts: { test: 'vitest run OUTSIDE_SECRET' },
    });
    writeFile(outside, 'secret.txt', 'OUTSIDE_SECRET\n');

    fs.mkdirSync(path.join(fixture, 'packages', 'manifest-link'), { recursive: true });
    fs.symlinkSync(
      path.join(outside, 'package.json'),
      path.join(fixture, 'packages', 'manifest-link', 'package.json'),
      'file',
    );
    fs.symlinkSync(outside, path.join(fixture, 'packages', 'outside-link'), 'dir');

    const before = snapshotTree(base);
    const { result, data } = runJson(fixture);
    const markdown = runCli(['--root', fixture]);
    const after = snapshotTree(base);

    assert.equal(result.status, 0);
    assert.equal(markdown.status, 0);
    assert.deepEqual(after, before, 'repository files changed during scan');
    assert.equal(data.packages.length, 1);
    const pkg = findPackage(data, '.', 'node-package');
    assert.equal(pkg.name, 'safe-root');
    assert.deepEqual(pkg.languages, ['javascript']);
    assert.deepEqual(pkg.frameworks, []);
    assert.deepEqual(pkg.testRunners, ['vitest']);
    assert.deepEqual(pkg.testScripts, ['test']);
    assert.deepEqual(pkg.signals, [
      'dependency:vitest',
      'manifest:package.json',
      'script-hint:vitest',
      'test-script:test',
    ]);
    assert.deepEqual(data.repository.packageManagers, [
      { name: 'npm', evidence: 'package-lock.json' },
    ]);
    assert.deepEqual(data.warnings, []);
    assert.equal(data.limits.truncated, false);
    assert.equal(data.limits.symlinksSkipped, 2);

    const forbidden = [
      'MANIFEST_EXTRA_SECRET',
      'CUSTOM_FIELD_SECRET',
      'TEST_SCRIPT_SECRET',
      'DEPLOY_SCRIPT_SECRET',
      'ENV_SECRET_SENTINEL',
      'ENV_LOCAL_SECRET_SENTINEL',
      'CREDENTIAL_SECRET_SENTINEL',
      'KEY_SECRET_SENTINEL',
      'SOURCE_SECRET_SENTINEL',
      'LOCKFILE_SECRET_SENTINEL',
      'OUTSIDE_SECRET',
      'vitest run --token',
      'deploy --token',
      'node-modules-secret',
      'dist-secret',
      'hidden-secret',
      'vendor-secret',
      'outside-secret',
    ];
    for (const output of [result.stdout, result.stderr, markdown.stdout, markdown.stderr]) {
      assert.ok(!output.includes(base), 'absolute base path leaked');
      assert.ok(!output.includes(fixture), 'absolute fixture path leaked');
      for (const value of forbidden) assert.ok(!output.includes(value), `sensitive value leaked: ${value}`);
    }
    assert.match(markdown.stdout, /symlinks skipped 2/);
    assert.match(markdown.stdout, /truncated false/);
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test('bounds depth, warns on malformed or oversized manifests, and sanitizes labels', () => {
  const base = makeBase('project-recon-bounds-');
  const fixture = path.join(base, 'repo');
  fs.mkdirSync(fixture, { recursive: true });

  try {
    writeJson(fixture, 'package.json', {
      name: 'root',
      scripts: {
        test: 'jest --runInBand',
        e2e: 'playwright test',
      },
    });
    writeFile(fixture, 'jest.config.cjs', '// JEST_CONFIG_SECRET\n');
    writeFile(fixture, 'playwright.config.ts', '// PLAYWRIGHT_CONFIG_SECRET\n');

    writeJson(fixture, 'packages/shallow/package.json', {
      name: 'shallow`pkg\nline',
    });
    writeJson(fixture, 'packages/deep/too/deep/package.json', {
      name: 'deep-pkg',
    });

    writeFile(fixture, 'broken/package.json', '{"name":"broken",');
    writeFile(fixture, 'broken/composer.json', '{"name":"broken"');
    writeFile(fixture, 'broken/Cargo.toml', '[package\nname = "broken"\n');

    const oversized = `{"name":"oversized","padding":"${'a'.repeat(MAX_MANIFEST_BYTES)}"}`;
    writeFile(fixture, 'packages/oversized/package.json', oversized);

    const { result, data } = runJson(fixture, ['--max-depth', '2']);
    assert.equal(result.status, 0);
    assert.equal(result.stderr, '');
    assert.deepEqual(
      data.packages.map((pkg) => `${pkg.path}:${pkg.kind}`),
      ['.:node-package', 'packages/shallow:node-package'],
    );

    const root = findPackage(data, '.', 'node-package');
    assert.equal(root.name, 'root');
    assert.deepEqual(root.testRunners, ['jest', 'playwright']);
    assert.deepEqual(root.testScripts, ['e2e', 'test']);
    assert.deepEqual(root.signals, [
      'config:jest.config.cjs',
      'config:playwright.config.ts',
      'manifest:package.json',
      'script-hint:jest',
      'script-hint:playwright',
      'test-script:e2e',
      'test-script:test',
    ]);

    const shallow = findPackage(data, 'packages/shallow', 'node-package');
    assert.equal(shallow.name, "shallow'pkg line");
    assert.ok(!result.stdout.includes('shallow`pkg'));
    assert.ok(!result.stdout.includes('`'), 'JSON output should not contain backticks');

    assert.equal(findPackage(data, 'packages/deep/too/deep'), undefined);
    assert.equal(findPackage(data, 'packages/oversized'), undefined);
    assert.equal(findPackage(data, 'broken'), undefined);
    assert.ok(!result.stdout.includes('deep-pkg'));
    assert.ok(!result.stdout.includes('oversized' + '"'));
    assert.ok(!result.stdout.includes('{"name":"broken"'));

    for (const expectedWarning of [
      'malformed manifest: broken/Cargo.toml (TOML parse failed)',
      'malformed manifest: broken/composer.json (invalid JSON)',
      'malformed manifest: broken/package.json (invalid JSON)',
      'manifest size limit reached; skipped: packages/oversized/package.json',
      'scan depth limit reached; deeper directories were skipped',
    ]) {
      assert.ok(data.warnings.includes(expectedWarning), `missing warning: ${expectedWarning}`);
    }
    assert.deepEqual(data.warnings, [...data.warnings].sort(compareStrings));

    assert.equal(data.limits.maxDepth, 2);
    assert.equal(data.limits.truncated, true);
    assert.equal(data.limits.symlinksSkipped, 0);
    assert.ok(data.limits.directoriesScanned > 0);
    assert.ok(data.limits.entriesScanned > 0);

    assert.deepEqual(data.recommendations.map((item) => item.skill), [
      'architecture-designer',
      'javascript-typescript',
    ]);
    assert.deepEqual(recommendationsBySkill(data)['architecture-designer'].affectedPackages, [
      '.',
      'packages/shallow',
    ]);
    assert.ok(!data.recommendations.some((item) => item.skill === 'project-recon'));

    const markdown = runCli(['--root', fixture, '--max-depth', '2']);
    assert.equal(markdown.status, 0);
    assert.match(markdown.stdout, /shallow'pkg line/);
    assert.ok(!markdown.stdout.includes('shallow`pkg'));
    assert.match(markdown.stdout, /truncated true/);
    assert.match(markdown.stdout, /scan depth limit reached/);
    assert.ok(!markdown.stdout.includes('JEST_CONFIG_SECRET'));
    assert.ok(!markdown.stdout.includes('PLAYWRIGHT_CONFIG_SECRET'));
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});

test('CLI validates arguments, root types, help, default cwd, and root symlink resolution', () => {
  const base = makeBase('project-recon-cli-');
  const fixture = path.join(base, 'repo');
  fs.mkdirSync(fixture, { recursive: true });

  try {
    writeJson(fixture, 'package.json', { name: 'cli-root' });
    fs.mkdirSync(path.join(fixture, 'nested', 'deeper'), { recursive: true });

    const help = runCli(['--help']);
    assert.equal(help.status, 0);
    assert.equal(help.stderr, '');
    assert.match(help.stdout, /^Usage: node map-monorepo\.mjs/m);
    assert.match(help.stdout, /--max-depth/);

    for (const args of [
      ['--unknown'],
      ['--root'],
      ['--max-depth'],
      ['--max-depth', '0', '--root', fixture],
      ['--max-depth', '9', '--root', fixture],
      ['--max-depth', 'abc', '--root', fixture],
      ['--root', path.join(base, 'missing')],
      ['--root', path.join(fixture, 'package.json')],
    ]) {
      const invalid = runCli(args);
      assert.equal(invalid.status, 2, `${args.join(' ')}: ${invalid.stderr}`);
      assert.match(invalid.stderr, /^Error:/);
      assert.equal(invalid.stdout, '');
    }

    const maxOne = runCli(['--root', fixture, '--max-depth', '1', '--json']);
    assert.equal(maxOne.status, 0);
    const maxOneData = JSON.parse(maxOne.stdout);
    assert.equal(maxOneData.limits.maxDepth, 1);
    assert.equal(maxOneData.limits.truncated, true);
    assert.ok(maxOneData.warnings.includes('scan depth limit reached; deeper directories were skipped'));
    assert.equal(maxOneData.packages.length, 1);

    const defaultCwd = runCli(['--json'], { cwd: fixture });
    assert.equal(defaultCwd.status, 0);
    const defaultData = JSON.parse(defaultCwd.stdout);
    assert.equal(defaultData.repository.root, '.');
    assert.equal(defaultData.repository.name, 'repo');
    assert.equal(defaultData.packages.length, 1);
    assert.ok(!defaultCwd.stdout.includes(base));

    const rootLink = path.join(base, 'root-link');
    fs.symlinkSync(fixture, rootLink, 'dir');
    const viaLink = runCli(['--root', rootLink, '--json']);
    assert.equal(viaLink.status, 0);
    const linkedData = JSON.parse(viaLink.stdout);
    assert.equal(linkedData.repository.root, '.');
    assert.equal(linkedData.repository.name, 'repo');
    assert.equal(linkedData.limits.symlinksSkipped, 0);
    assert.equal(linkedData.packages.length, 1);
    assert.ok(!viaLink.stdout.includes(base));
  } finally {
    fs.rmSync(base, { recursive: true, force: true });
  }
});
