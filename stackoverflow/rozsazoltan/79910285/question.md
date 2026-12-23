# Stack Overflow Question 79910285

- Question ID: 79910285
- Title: pnpm reports incorrect peer dependency version warning when `vite` is aliased to `@voidzero-dev/vite-plus-core` by Vite+
- URL: https://stackoverflow.com/questions/79910285/pnpm-reports-incorrect-peer-dependency-version-warning-when-vite-is-aliased-to
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I created a test Vite+ project. Then I tried to install the `@tailwindcss/vite` plugin using the `vp install` command, which supports many Vite versions, but I still ran into a warning. (Although it can be seen that pnpm also reports an issue for the `vite-plus` package by default.)
```none
❯ vp install @tailwindcss/vite
VITE+ - The Unified Toolchain for the Web

Already up to date
Progress: resolved 130, reused 62, downloaded 0, added 0, done
 WARN  Issues with peer dependencies found
.
├─┬ @tailwindcss/vite 4.2.2
│ └── ✕ unmet peer vite@"^5.2.0 || ^6 || ^7 || ^8": found 0.1.12
└─┬ vite-plus 0.1.12
  └─┬ @voidzero-dev/vite-plus-test 0.1.12
    └── ✕ unmet peer vite@"^6.0.0 || ^7.0.0 || ^8.0.0-0": found 0.1.12
Done in 595ms using pnpm v10.32.1

tip: Available short aliases: i = install, rm = remove, un = uninstall, up = update, ls = list, ln = link
```

As I discovered, in the background Vite+ installs a different new package whenever it sees the term "vite", using "vite" only as a symlink. The latest release of this new package is 0.1.12.
* https://www.npmjs.com/package/@voidzero-dev/vite-plus-core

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
    }
  },
  "dependencies": {
    "@tailwindcss/vite": "^4.2.2"
  }
}
```

Although the installation completed, the warning is quite misleading. How can it be eliminated?
