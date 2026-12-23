# Stack Overflow Question 79438289 — Answers

- Question ID: 79438289
- Question title: How to remove unused colors during build?
- Question URL: https://stackoverflow.com/questions/79438289/how-to-remove-unused-colors-during-build
- Question author: Justin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79438630
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79438289/how-to-remove-unused-colors-during-build/79438630#79438630
- Question author: Justin

### Answer Markdown

### My previous tests without Vite

The question is only interesting to me because TailwindCSS doesn't even include unused variables and classes in the first place. So if the goal is to remove "unused" variables, I believe that was solved long ago. There was a bug in TailwindCSS v4 that left them in, but it was quickly fixed, probably in v4.0.5.

It definitely works well in the CLI and with PostCSS. I looked into this in more depth during a native conversion. See:

* [Convert TailwindCSS to native CSS by v4 engine](https://stackoverflow.com/a/79414154/15167500)

### `--color-*: initial`, why it's a half-finished solution

I was surprised to find that the issue hasn't been solved in Vite yet. That's probably why you brought up the question. I think [the answer you provided](https://stackoverflow.com/a/79438415/15167500) doesn't actually solve the problem; it just hides it. Your solution effectively disables the default classes, but if you still add 20 colors and only end up using 3, the build will still include all 20 colors.

### Workaround solution to ensure compression: PurgeCSS

I would find it worth reporting the bug. In the meantime, use the PurgeCSS plugin to ensure that all unused variables and classes are removed from the output.

* [Get started TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Get started PurgeCSS by PostCSS](https://purgecss.com/getting-started.html) - PurgeCSS Docs

##### Dependencies
```none
npm install tailwindcss @tailwindcss/vite postcss @fullhuman/postcss-purgecss
```

##### Configuration
**vite.config.js**
```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { purgeCSSPlugin } from '@fullhuman/postcss-purgecss'

// Custom PostCSS plugin to remove comments
const removeCommentRules = (root: any) => {
  root.walkComments((comment: any) => {
    comment.remove()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(), // I know you're using Svelte, so naturally, replace the relevant configurations, but the important part is really just PurgeCSS.
    tailwindcss(),
  ],
  css: {
    postcss: {
      plugins: [
        purgeCSSPlugin({
          content: [
            './**/*.html',
            './**/*.js',
            './**/*.jsx',
            './**/*.ts',
            './**/*.tsx',
          ],
          defaultExtractor: content => content.match(/[\w-/:.\[\]\(\)_\[\]]+(?<!:)/g) || [],
          variables: true,  // Remove unused CSS variables
          keyframes: true,  // Remove unused animations
          fontFace: true,   // Remove unused font faces
        }),
        removeCommentRules,
      ]
    }
  }
})
```

**style.css**
```
@import 'tailwindcss';

/* ... */
```

##### Test

```none
npm run build
```

The result went from 18KB to 4KB. This can be further optimized if you don't need other parts in the output, as mentioned in the linked TailwindCSS to nativeCSS post.

### Tested steps
* Disabling automatic source detection with `source(none)` -> Not a good result (18kb with unused variables)
* Excluding files and directories from automatic source detection with `.gitignore` -> Not a good result (18kb with unused variables)
* Using `@tailwindcss/postcss` plugin instead of the more compatible vite plugin -> Not a good result (18kb with unused variables)
* Using `@tailwindcss/postcss` plugin and `purgecss` -> not recommended for Vue projects, would work without Vite (Specific error due to Vue; It probably would have worked in a native JavaScript Vite project; But it's no coincidence that we have a Vite-specific plugin from TailwindCSS.)
* Using `@tailwindcss/vite` plugin and `purgecss` -> successful (4kb without unused variables)

### v4-related content

* [`tailwindlabs/tailwindcss` PR #16211 - fix: only expose used CSS variable](https://github.com/tailwindlabs/tailwindcss/pull/16211) - GitHub
* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs
* [Unused classes and variables are included in the native CSS output of Tailwind](https://stackoverflow.com/a/79424839/15167500) - StackOverflow

### Why can't exclude files from TailwindCSS when using Vite?

> When using `@tailwindcss/vite`, Tailwind uses the Vite module graph to scan code for class names, rather than the file system huelistics (when not using `@tailwindcss/vite`). Thus these other class names might be appearing in some compiled code.
> 
> You may be able to switch to the file-based scanning in Vite once [`tailwindlabs/tailwindcss PR #16425`](https://github.com/tailwindlabs/tailwindcss/pull/16425) is in.

Thanks for @Wongjn!
