# Stack Overflow Question 79882598 — Answers

- Question ID: 79882598
- Question title: Error: Cannot find module '../lightningcss.win32-x64-msvc.node' with two different LightningCSS versions, TailwindCSS does not work
- Question URL: https://stackoverflow.com/questions/79882598/error-cannot-find-module-lightningcss-win32-x64-msvc-node-with-two-differe
- Question author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79882612
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79882598/error-cannot-find-module-lightningcss-win32-x64-msvc-node-with-two-differe/79882612#79882612
- Question author: rozsazoltan

### Answer Markdown

Although [this answer](https://stackoverflow.com/a/79882607/15167500) installs the faulty `lightningcss-win32-x64-msvc` package directly, a possible solution is to install `lightningcss`, which also includes the mentioned package as a dependency.

While keeping the different versions, the missing module can also be included separately:

```none
npm i -D lightningcss
```

or directly linked to TailwindCSS with a fixed version:

```none
npm i -D lightningcss@1.30.2
```

* Up to TailwindCSS v4.1.14, v1.30.1 is required;
* from v4.1.15 onwards, v1.30.2 is required.

Since it has become a direct dependency of our project, this is where it will primarily look for the module.

References:
* https://www.npmjs.com/package/lightningcss
* https://github.com/tailwindlabs/tailwindcss/pull/19143

## Answer 2 of 3

- Answer ID: 79882607
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79882598/error-cannot-find-module-lightningcss-win32-x64-msvc-node-with-two-differe/79882607#79882607
- Question author: rozsazoltan

### Answer Markdown

While keeping the different versions, the missing module can also be included separately:

```none
npm i -D lightningcss-win32-x64-msvc
```

or directly linked to TailwindCSS with a fixed version:

```none
npm i -D lightningcss-win32-x64-msvc@1.30.2
```

* Up to TailwindCSS v4.1.14, v1.30.1 is required;
* from v4.1.15 onwards, v1.30.2 is required.

Since it has become a direct dependency of our project, this is where it will primarily look for the module.

References:
* https://www.npmjs.com/package/lightningcss-win32-x64-msvc
* https://github.com/tailwindlabs/tailwindcss/pull/19143

## Answer 3 of 3

- Answer ID: 79882599
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79882598/error-cannot-find-module-lightningcss-win32-x64-msvc-node-with-two-differe/79882599#79882599
- Question author: rozsazoltan

### Answer Markdown

You need to determine exactly which of your dependencies require LightningCSS, and which versions they use, just as you did in the question via `npm ls` command.

If you don't see the version required by TailwindCSS v4 everywhere, then this solution could definitely be the key for you.

It may happen that the LightningCSS version was pinned either by mistake or intentionally. LightningCSS is generally used to replace autoprefixer and other packages, ensuring that the CSS generated for production is suitable for a specific target. Since using different versions simultaneously usually causes problems, you should align with TailwindCSS v4 and force our package - where you see a differing version (in the question, the `@expo/metro-config` package) - to use the TailwindCSS version.

**package.json**
```json
{
  "dependencies": {
    "expo": "^54",
    "tailwindcss": "^4",
    "@tailwindcss/vite": "^4"
  },
  "overrides": {
    "@expo/metro-config": {
      "lightningcss": "1.30.2"
    }
  }
}
```

Before installing, it may be a good idea to delete `node_modules` and the `lock` file, as they might retain the previous incorrect `@expo/metro-config` installation with the wrong LightningCSS version. After installation, you can check the version numbers:

```none
$ npm ls lightningcss

├─┬ @tailwindcss/postcss@4.1.18
│ └─┬ @tailwindcss/node@4.1.18
│   └── lightningcss@1.30.2
└─┬ expo@54.0.0-preview.16
  └─┬ @expo/metro-config@0.21.11
    └── lightningcss@1.30.2
```

If they match, the error will disappear.

Warning! TailwindCSS occasionally bumps its LightningCSS dependency version, so over time you may need to update it as well.
