# Stack Overflow Question 79468826 — Answers

- Question ID: 79468826
- Question title: plugin externalize-deps - This package is ESM only but it was tried to load by `require`
- Question URL: https://stackoverflow.com/questions/79468826/plugin-externalize-deps-this-package-is-esm-only-but-it-was-tried-to-load-by
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79468827
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79468826/plugin-externalize-deps-this-package-is-esm-only-but-it-was-tried-to-load-by/79468827#79468827
- Question author: rozsazoltan

### Answer Markdown

It's possible that you imported the plugin into `vite.config.js` using ESM, but `vite.config.js` works as CJS by default unless instructed otherwise.

The error mainly occurs in Node.js v22 or lower, where ESM files cannot load sources by default using [`require`](https://nodejs.org/docs/latest-v22.x/api/esm.html#require). In versions of Node.js greater than v22, this behavior can be enforced with the [`--experimental-require-module`](https://nodejs.org/docs/latest-v22.x/api/modules.html#loading-ecmascript-modules-using-require) flag, but **it is not recommended**. Instead, use well-established stable and clear solutions.

How can I tell `vite.config.js` that I want to run it as ESM?

* [This package is ESM only](https://vite.dev/guide/troubleshooting.html#this-package-is-esm-only) - Vite Docs

### Solutions

* Rename the config-file to `vite.config.mjs` (or `vite.config.mts`), which will enforce modular ESM execution.

  **vite.config.mjs** (instead of vite.config.js) or **vite.config.mts** (instead of vite.config.ts)
  ```js
  import { defineConfig } from "vite";
  import examplePlugin from "example-package";
  
  export default defineConfig({
    plugins: [
      examplePlugin(),
    ],
  });
  ```

* or in the project's `package.json` file, set the project type to module with the `"type": "module"` setting, so that every JavaScript running within will execute as modular ESM.

  **package.json**
  ```json
  {
    "type": "module",
    "devDependencies": {
      "example-package": "^1",
      "vite": "^6"
    }
  }
  ```
