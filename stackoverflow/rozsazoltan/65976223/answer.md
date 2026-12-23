# Stack Overflow Question 65976223 — Answers

- Question ID: 65976223
- Question title: How to use calc() in tailwind CSS?
- Question URL: https://stackoverflow.com/questions/65976223/how-to-use-calc-in-tailwind-css
- Question author: kob003
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79546693
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/65976223/how-to-use-calc-in-tailwind-css/79546693#79546693
- Question author: kob003

### Answer Markdown

### TLDR: Use utilities by `@utility`

```css
/* 100vh - h-{number} */
@utility h-screen-minus-* {
  height: calc(100vh - var(--spacing) * --value(integer));
  height: calc(100vh - --value([length]));
}
/* 100dvh - h-{number} */
@utility h-dvh-minus-* {
  height: calc(100dvh - var(--spacing) * --value(integer));
  height: calc(100dvh - --value([length]));
}
/* 100lvh - h-{number} */
@utility h-lvh-minus-* {
  height: calc(100lvh - var(--spacing) * --value(integer));
  height: calc(100lvh - --value([length]));
}
/* 100svh - h-{number} */
@utility h-lvh-minus-* {
  height: calc(100svh - var(--spacing) * --value(integer));
  height: calc(100svh - --value([length]));
}
/* 100% - h-{number} */
@utility h-full-minus-* {
  height: calc(100% - var(--spacing) * --value(integer));
  height: calc(100% - --value([length]));
}

/* 100vw - w-{number} */
@utility w-screen-minus-* {
  width: calc(100vw - var(--spacing) * --value(integer));
  width: calc(100vw - --value([length]));
}
/* 100% - w-{number} */
@utility w-full-minus-* {
  width: calc(100% - var(--spacing) * --value(integer));
  width: calc(100% - --value([length]));
}
```

### Avoid declaring many different custom class names

Declaring calculation-based classes one by one is not a great idea, as it results in a compiled CSS file filled with many unnecessary, single-use classes. Instead, we should focus on defining reusable utilities that can easily cover multiple use cases.

### TailwindCSS v4

#### New utility: `h-screen-minus-{number}`

Sticking to the question, we subtract `h-7` from `100vh` (screen). We can call this utility `h-screen-minus`. The format `h-screen-minus-{number}` means we subtract `{number}` from `100vh`. Like this:

* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [Sizing: `height` - `height: calc(var(--spacing) * <number>);`](https://tailwindcss.com/docs/height) - TailwindCSS v4 Docs
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Supporting theme, bare, and arbitrary values together](https://tailwindcss.com/docs/adding-custom-styles#supporting-theme-bare-and-arbitrary-values-together) - TailwindCSS v4 Docs

In the example, instead of using 4 separate calculated classes, I used a single shared utility. This significantly improved my compiled CSS, avoiding the complexity of dealing with 4 different calculation-based class names, such as: `h-\[calc\(100vh\-2rem\)\]` Moreover, I didn't have to memorize the rem values; instead, I could use the spacing introduced in v4, ensuring consistent sizing.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility h-screen-minus-* {
      height: calc(100vh - var(--spacing) * --value(integer)); /* handle numbers e.g. h-screen-minus-12 */
      height: calc(100vh - --value([length])); /* handle arbitrary values e.g. h-screen-minus-[20px] */
    }
    </style>

    <div class="flex text-white">
      <div class="h-screen w-30 bg-red-800">100vh</div>
      <div class="h-screen-minus-7 w-30 bg-red-700">100vh - (h-7)</div>
      <div class="h-screen-minus-14 w-30 bg-red-600">100vh - (h-14)</div>
      <div class="h-screen-minus-96 w-30 bg-red-500">100vh - (h-96)</div>
      <div class="h-screen-minus-[80px] w-30 bg-red-500">100vh - (h-[80px])</div>
    </div>

<!-- end snippet -->

#### New utility: `w-screen-minus-{number}`

This can also be applied to width, where `100vw - h-{number}` would be, for example, `w-screen-minus-{number}`.

* Same sources, with:
* [Sizing: `width` - `width: calc(var(--spacing) * <number>);`](https://tailwindcss.com/docs/width) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility w-screen-minus-* {
      width: calc(100vw - var(--spacing) * --value(integer)); /* handle numbers e.g. w-screen-minus-12 */
      width: calc(100vw - --value([length])); /* handle arbitrary values e.g. w-screen-minus-[20px] */
    }
    </style>

    <div class="flex flex-col text-white">
      <div class="w-screen h-7 bg-red-800">100vw</div>
      <div class="w-screen-minus-7 h-7 bg-red-700">100vw - (w-7)</div>
      <div class="w-screen-minus-14 h-7 bg-red-600">100vw - (w-14)</div>
      <div class="w-screen-minus-96 h-7 bg-red-500">100vw - (w-96)</div>
      <div class="w-screen-minus-[80px] h-7 bg-red-500">100vw - (w-[80px])</div>
    </div>

<!-- end snippet -->
