# Stack Overflow Question 76021044 — Answers

- Question ID: 76021044
- Question title: Custom layout using components
- Question URL: https://stackoverflow.com/questions/76021044/custom-layout-using-components
- Question author: EdMadd
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76021207
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76021044/custom-layout-using-components/76021207#76021207
- Question author: EdMadd

### Answer Markdown

The mentioned `directus` uses `Vite` for the translation. See here: <br> https://github.com/directus/examples/blob/main/vue/package.json

So there is an issue with importing the file to `Vite`.

## Vite - Error: `Could not resolve XY file`

The meaning of the `Could not resolve` error message in Vite is that it can't find the required file or module. This could be because you used an incorrect file path, or the module or file is missing from the project.

## Vite - How to import `*.vue` files

The extension-less import was intentionally removed from `Vite`, which is also followed in `vue-cli`.

The correct way of importing always includes the extension!

For example `Page.vue` importing
```js
// Not working !!!
import Page from "Page" // don't use this

// Successfully !!!
import Page from "Page.vue" 
```

You can read more about this issue here: <br> https://github.com/vitejs/vite/issues/178
