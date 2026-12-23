# Stack Overflow Question 80020674 — Answers

- Question ID: 80020674
- Question title: How to import jQuery in Vue3 project
- Question URL: https://stackoverflow.com/questions/80020674/how-to-import-jquery-in-vue3-project
- Question author: user30935374
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80020693
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/80020674/how-to-import-jquery-in-vue3-project/80020693#80020693
- Question author: user30935374

### Answer Markdown

If your project doesn't need jQuery on its own, Lightbox2 includes (but only from v2.12) the right version for itself as a dependency.

* https://github.com/lokesh/lightbox2/blob/dev/package.json#L43-L45

Otherwise:

```none
npm install jquery lightbox2
```

Assuming you're using Vite, avoid importing dependencies directly from `node_modules`. Vite handles CommonJS and UMD dependencies through dependency pre-bundling.

* https://vite.dev/guide/dep-pre-bundling

In your `main.ts`, use:

```
import 'lightbox2'
import 'lightbox2/dist/css/lightbox.css'
```

Lightbox2 loads jQuery internally, so you don't need to import it separately unless you're using it elsewhere. In that case, use:

```
import $ from 'jquery'
```

The error occurs because Lightbox2's UMD wrapper relies on top-level `this`, which is `undefined` in ES modules.
