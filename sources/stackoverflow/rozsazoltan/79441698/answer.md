# Stack Overflow Question 79441698 — Answers

- Question ID: 79441698
- Question title: From v4 the reset style cannot be overridden by TailwindCSS classes
- Question URL: https://stackoverflow.com/questions/79441698/from-v4-the-reset-style-cannot-be-overridden-by-tailwindcss-classes
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79441699
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79441698/from-v4-the-reset-style-cannot-be-overridden-by-tailwindcss-classes/79441699#79441699
- Question author: rozsazoltan

### Answer Markdown

**TL;DR**: _Do not use unlayered CSS. **Always use layers weaker than `utilities`**, for example `@layer base` for your own CSS styling._

Since TailwindCSS classes are in CSS-native cascade layers from v4, the previously used padding-reset method becomes "deprecated" because TailwindCSS classes will create a lower rule. Instead, we should also place our custom overriding class in CSS-native cascade layers, like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    @layer base {
      * {
        padding: 0;
      }
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    TailwindCSS v4 - Expected: rectangle (working in v4)
    <div class="bg-red-200 w-32 h-32 px-32 py-16"></div>

<!-- end snippet -->

* [Cascade layers](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers) - MDN Docs
* [Creating cascade layers](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers#creating_cascade_layers) - MDN Docs
* [`@layer CSS at-rule`](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

> Native cascade layers - giving us more control than ever over how different style rules interact with each other.

* [Designed for the modern web](https://tailwindcss.com/blog/tailwindcss-v4#designed-for-the-modern-web) - TailwindCSS v4 Blog
* [What is the order of precedence for CSS? How working CSS Cascade Layers?](https://stackoverflow.com/a/79777221/15167500) - StackOverflow

## Answer 2 of 2

- Answer ID: 79739699
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79441698/from-v4-the-reset-style-cannot-be-overridden-by-tailwindcss-classes/79739699#79739699
- Question author: rozsazoltan

### Answer Markdown

Although the question does not specifically cover reset-like unlayered CSS injected from external sources (e.g. from a package), you can wrap the entire imported stylesheet within a layer, for instance the base layer:

**reset.css**
```css
* {
  padding: 0;
}
```

**global.css**
```css
@import "reset.css" layer(base);
```

* [`layer()` CSS function](https://developer.mozilla.org/en-US/docs/Web/CSS/@import/layer_function) - MDN Docs
* [In which order do CSS stylesheets override?](https://stackoverflow.com/a/79777970/15167500) - StackOverflow
