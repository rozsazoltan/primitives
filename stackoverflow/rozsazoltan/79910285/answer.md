# Stack Overflow Question 79910285 — Answers

- Question ID: 79910285
- Question title: pnpm reports incorrect peer dependency version warning when `vite` is aliased to `@voidzero-dev/vite-plus-core` by Vite+
- Question URL: https://stackoverflow.com/questions/79910285/pnpm-reports-incorrect-peer-dependency-version-warning-when-vite-is-aliased-to
- Question author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79910286
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79910285/pnpm-reports-incorrect-peer-dependency-version-warning-when-vite-is-aliased-to/79910286#79910286
- Question author: rozsazoltan

### Answer Markdown

`vp install` is an internal mechanism that also takes `bundledVersions` into account. Although the pnpm package manager sees the "vite" symlink and thinks the project's Vite version is 0.1.12, in reality, due to the global Vite+ installation, Vite 8 is used, provided by the globally installed `vite-plus-core` package.

[`voidzero-dev/vite-plus` - `packages/core/package.json` line L219-L223](https://github.com/voidzero-dev/vite-plus/blob/fb7cc34e9d2e92cc0066ae608fd26896501806d2/packages/core/package.json#L219-L223)

```json
{
  // ...
  "bundledVersions": {
    "vite": "8.0.0",
    "rolldown": "1.0.0-rc.9",
    "tsdown": "0.21.4"
  }
}
```

Vite+ was not installed globally via a package manager; instead, it uses its own installer package and effectively behaves like a separate package manager (from `~/.vite-plus/bin/vp`). However, in the background, it installs packages using the package manager you chose (pnpm by default).

### Manual solution via package.json

So you need to tell pnpm that 0.1.12 is actually the correct and expected result for the `vite-plus` and `@tailwindcss/vite` packages, something like this via `peerDependencyRules.allowedVersions`:
```json
{
  // ...
  "devDependencies": {
    "typescript": "~5.9.3",
    "vite": "npm:@voidzero-dev/vite-plus-core@latest",
    "vite-plus": "latest"
  },
  "packageManager": "pnpm@10.32.1",
  "pnpm": {
    "overrides": {
      "vite": "npm:@voidzero-dev/vite-plus-core@latest",
      "vitest": "npm:@voidzero-dev/vite-plus-test@latest"
    },
    "peerDependencyRules": {
      "allowedVersions": {
        "@tailwindcss/vite>vite": "^0",
        "@voidzero-dev/vite-plus-test>vite": "^0"
      }
    }
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.2.2"
  }
}
```

## Answer 2 of 3

- Answer ID: 79912612
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79910285/pnpm-reports-incorrect-peer-dependency-version-warning-when-vite-is-aliased-to/79912612#79912612
- Question author: rozsazoltan

### Answer Markdown

Until a proper solution is available, pnpm can still be manipulated in an automated way.

### Solution via Script

Just create `.pnpmfile.cjs` and override `@voidzero-dev/vite-plus-core` version dynamically with `bundledVersions.vite`.

This makes it possible to retrieve the actual Vite version from `bundledVersions.vite`, and then use it to add VitePlus support only to packages that truly support that specific version. So if `bundledVersions.vite` is v8, but you install a dependency that only supports Vite 5-7, you will still receive the warning.

**.pnpmfile.cjs** (in your project root)
```js
let vitePlusCoreVersion = null;
let bundledVite = null;
const logs = [];

// pnpm alias resolves vite instead of @voidzero-dev/vite-plus-core, try both paths
const candidates = [
  "./node_modules/vite/package.json",
  "./node_modules/@voidzero-dev/vite-plus-core/package.json",
];

for (const candidate of candidates) {
  try {
    const viteCore = require(candidate);
    if (viteCore.name === "@voidzero-dev/vite-plus-core") {
      vitePlusCoreVersion = viteCore.version;
      bundledVite = viteCore.bundledVersions?.vite;
      logs.push(`Loaded from ${candidate}: ${vitePlusCoreVersion} (bundled vite: ${bundledVite})`);
      break;
    }
  } catch {}
}

if (!bundledVite) {
  logs.push("vite-plus-core not found, peer dependency ranges will not be extended");
}

function satisfiesRange(version, range) {
  const bundledMajor = parseInt(version.split(".")[0], 10);
  const majorsInRange = [...range.matchAll(/\^?(\d+)/g)].map(m => parseInt(m[1], 10));
  return majorsInRange.includes(bundledMajor);
}

function extendViteRange(pkg, field) {
  const deps = pkg[field];
  if (!deps?.vite || !bundledVite || !vitePlusCoreVersion) return;

  if (satisfiesRange(bundledVite, deps.vite)) {
    logs.push(`${pkg.name}[${field}]: ${deps.vite} || ${vitePlusCoreVersion}`);
    deps.vite = `${deps.vite} || ${vitePlusCoreVersion}`;
  }
  // If the range does not match, the package does not support the vite version specified
  // in bundledVersions - this is more precise than blindly allowing all vite-plus-core
  // versions via ^0 or adding them manually one by one.
}

function readPackage(pkg) {
  extendViteRange(pkg, "dependencies");
  extendViteRange(pkg, "devDependencies");
  extendViteRange(pkg, "peerDependencies");
  return pkg;
}

function afterAllResolved(lockfile) {
  if (logs.length) {
    console.log("\n[Fix Vite version]\n" + logs.join("\n") + "\n\n");
  }
  return lockfile;
}

module.exports = { hooks: { readPackage, afterAllResolved } };
```

### Test #01

```none
❯ vp install @tailwindcss/vite
VITE+ - The Unified Toolchain for the Web

Progress: resolved 128, reused 60, downloaded 0, added 0

[Fix Vite version]
Loaded from ./node_modules/vite/package.json: 0.1.13 (bundled vite: 8.0.1)
@tailwindcss/vite[devDependencies]: ^8.0.0 || 0.1.13
@tailwindcss/vite[peerDependencies]: ^5.2.0 || ^6 || ^7 || ^8 || 0.1.13
@voidzero-dev/vite-plus-test[peerDependencies]: ^6.0.0 || ^7.0.0 || ^8.0.0-0 || 0.1.13

Packages: +14
++++++++++++++
Progress: resolved 130, reused 62, downloaded 0, added 0, done

dependencies:
+ @tailwindcss/vite 4.2.2

Done in 1.2s using pnpm v10.32.1

tip: Available short aliases: i = install, rm = remove, un = uninstall, up = update, ls = list, ln = link
```

### Test #02

```none
❯ vp install @tailwindcss/vite@4.1
VITE+ - The Unified Toolchain for the Web

Progress: resolved 136, reused 57, downloaded 1, added 0

[Fix Vite version]
Loaded from ./node_modules/vite/package.json: 0.1.13 (bundled vite: 8.0.1)
@voidzero-dev/vite-plus-test[peerDependencies]: ^6.0.0 || ^7.0.0 || ^8.0.0-0 || 0.1.13

Packages: +7 -5
+++++++-----
Progress: resolved 142, reused 63, downloaded 1, added 7, done
 WARN  Issues with peer dependencies found
.
└─┬ @tailwindcss/vite 4.1.18
  └── ✕ unmet peer vite@"^5.2.0 || ^6 || ^7": found 0.1.13

dependencies:
- @tailwindcss/vite 4.2.2
+ @tailwindcss/vite 4.1.18 (4.2.2 is available)

Done in 1.4s using pnpm v10.32.1

tip: Available short aliases: i = install, rm = remove, un = uninstall, up = update, ls = list, ln = link
```

From Test 1 (with `@tailwindcss/vite@4.2` what supports Vite 8), it's clear that no warning appears when everything is correct.

From Test 2 (with `@tailwindcss/vite@4.1` what doesn't support Vite 8), it shows that if the Vite version is indeed incompatible, the warning still remains only for the relevant cases.

## Answer 3 of 3

- Answer ID: 79912585
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79910285/pnpm-reports-incorrect-peer-dependency-version-warning-when-vite-is-aliased-to/79912585#79912585
- Question author: rozsazoltan

### Answer Markdown

> Because overriding Vite through overrides causes the package manager to see the Vite+ version, it leads to unmet peer dependency rule warnings. Currently, this can only be overridden by using the `allowAny` rule.

```json
{
  "name": "test",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vp dev",
    "build": "tsc && vp build",
    "preview": "vp preview",
    "prepare": "vp config"
  },
  "devDependencies": {
    "typescript": "~5.9.3",
    "vite": "npm:@voidzero-dev/vite-plus-core@latest",
    "vite-plus": "latest"
  },
  "packageManager": "pnpm@10.32.1",
  "pnpm": {
    "overrides": {
      "vite": "npm:@voidzero-dev/vite-plus-core@latest",
      "vitest": "npm:@voidzero-dev/vite-plus-test@latest"
    },
    "peerDependencyRules": {
      "allowAny": [
        "vite",
        "vitest"
      ]
    }
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.2.2"
  }
}
```

Reference: https://github.com/voidzero-dev/vite-plus/issues/1021
