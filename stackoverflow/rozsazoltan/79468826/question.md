# Stack Overflow Question 79468826

- Question ID: 79468826
- Title: plugin externalize-deps - This package is ESM only but it was tried to load by `require`
- URL: https://stackoverflow.com/questions/79468826/plugin-externalize-deps-this-package-is-esm-only-but-it-was-tried-to-load-by
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am installing a plugin in Vite, but I run into an error message stating that the package only supports ESM, not CJS.

**package.json**
```json
{
  "devDependencies": {
    "example-package": "^1",
    "vite": "^6"
  }
}
```

**vite.config.js**
```js
import { defineConfig } from "vite";
import examplePlugin from "example-package"; // that's ESM import, whats a problem?

export default defineConfig({
  plugins: [
    examplePlugin(),
  ],
});
```

> ✘ [ERROR] Failed to resolve "example-package". This package is ESM only but it was tried to load by `require`. [plugin externalize-deps]

I have installed the package correctly via npm, as the import is handled properly in the `vite.config.js` file. So what is the issue with ESM import?
