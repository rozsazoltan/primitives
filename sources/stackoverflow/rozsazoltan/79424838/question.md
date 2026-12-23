# Stack Overflow Question 79424838

- Question ID: 79424838
- Title: Unused classes and variables are included in the native CSS output of Tailwind
- URL: https://stackoverflow.com/questions/79424838/unused-classes-and-variables-are-included-in-the-native-css-output-of-tailwind
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Unused CSS classes are included in the output.css when converting Tailwind classes to native CSS.

The error occurs when using Tailwind CLI.

* [Get started with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli)

The error occurs when using PostCSS & TailwindCSS together.

* [Get started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss)

Example file:
```css
@import "tailwindcss";
```
```html
<div class="text-center text-red-500 font-bold text-[2rem] lg:text-[4rem] lg:text-left md:hover:first:text-blue-500 space-y-6">
  Hello, World!
</div>
```

Result in both cases (**2763 lines**):
```css
@layer theme {
  :root, :host {
    --font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
    --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
    --color-red-500: oklch(.637 .237 25.331);
    --color-blue-500: oklch(.623 .214 259.815);
    --spacing: .25rem;
    --font-weight-bold: 700;
    --ease-in: cubic-bezier(.4, 0, 1, 1);
    --ease-out: cubic-bezier(0, 0, .2, 1);
    --ease-in-out: cubic-bezier(.4, 0, .2, 1);
    --default-transition-duration: .15s;
    --default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
    --default-font-family: var(--font-sans);
    --default-font-feature-settings: var(--font-sans--font-feature-settings);
    --default-font-variation-settings: var(--font-sans--font-variation-settings);
    --default-mono-font-family: var(--font-mono);
    --default-mono-font-feature-settings: var(--font-mono--font-feature-settings);
    --default-mono-font-variation-settings: var(--font-mono--font-variation-settings);
  }
}

@layer base, components;

@layer utilities {
  *, :after, :before, ::backdrop {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }
  
  ::file-selector-button {
    box-sizing: border-box;
    border: 0 solid;
    margin: 0;
    padding: 0;
  }

  /* ... */

  .\@container, .\@container-\[inline-size\] {
    container-type: inline-size;
  }
  
  .pointer-events-auto {
    pointer-events: auto;
  }
  
  /* ... */
  
  .not-sr-only {
    clip: auto;
    white-space: normal;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    position: static;
    overflow: visible;
  }
}
```
