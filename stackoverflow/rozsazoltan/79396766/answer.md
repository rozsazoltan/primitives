# Stack Overflow Question 79396766 — Answers

- Question ID: 79396766
- Question title: vite dependency resolving issue: missing ... specifier
- Question URL: https://stackoverflow.com/questions/79396766/vite-dependency-resolving-issue-missing-specifier
- Question author: barmaxon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79396788
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79396766/vite-dependency-resolving-issue-missing-specifier/79396788#79396788
- Question author: barmaxon

### Answer Markdown

You can list external, non-mappable sources for Vite in the [`optimizeDeps.include`](https://vite.dev/config/dep-optimization-options#optimizedeps-include) property of the `vite.config.js`.

> By default, linked packages not inside `node_modules` are not pre-bundled. Use this option to force a linked package to be pre-bundled.

```js
import { defineConfig } from 'vite'

export default defineConfig({
  optimizeDeps: {
    include: ['@materializecss/materialize'],
  },
})
```

Or you have the option to add the file as a custom alias with [`resolve.alias`](https://vite.dev/config/shared-options.html#resolve-alias) property.

```js
import { defineConfig } from 'vite'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@materialize/materialize': path.resolve(__dirname, 'node_modules/@materializecss/materialize'),
    },
  },
})
```
