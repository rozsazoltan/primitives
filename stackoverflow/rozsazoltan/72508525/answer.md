# Stack Overflow Question 72508525 — Answers

- Question ID: 72508525
- Question title: Target single breakpoint only
- Question URL: https://stackoverflow.com/questions/72508525/target-single-breakpoint-only
- Question author: Noitidart
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79797857
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72508525/target-single-breakpoint-only/79797857#79797857
- Question author: Noitidart

### Answer Markdown

## TailwindCSS v4

### Stacking variants (& use range breakpoints)

Although, as others have mentioned, the breakpoint range is indeed an easy solution when stacking variants:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="text-amber-500 md:max-lg:text-blue-500">Hello World (amber by default; blue in only md)</div>


<!-- end snippet -->

### Declare custom variant manually

You might often want to focus on a single breakpoint. For this, you can easily create custom variants in v4 like this:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant md-only {
      @media (width >= theme(breakpoint.md)) and (width < theme(breakpoint.lg)) {
        @slot;
      }
    }
    </style>

    <div class="text-amber-500 md-only:text-blue-500">Hello World (amber by default; blue in only md)</div>

<!-- end snippet -->

### Declare custom variant automatically

And by writing a JS plugin, you can also automate the creation of "only" variants, so that they are automatically generated based on references to the next breakpoint - using the `--breakpoint-*` namespace.

**only-breakpoint-variants.plugin.js**
```js
import plugin from 'tailwindcss/plugin'

export default plugin(function ({ addVariant, theme }) {
  const breakpoints = theme('breakpoint')
  const keys = Object.keys(breakpoints).filter(k => k !== '__CSS_VALUES__')

  keys.forEach((key, index) => {
    const min = breakpoints[key]
    const next = keys[index + 1]
    const max = next ? breakpoints[next] : null

    const mediaQuery = max
      ? `(width >= ${min}) and (width < ${max})`
      : `(width >= ${min})`

    addVariant(`${key}-only`, `@media ${mediaQuery}`)
  })
})
```

**main.css**
```css
@import "tailwindcss";
@plugin "./only-breakpoint-variants.plugin.js";
```

**index.html** (for test)
```html
<div class="text-amber-500 md-only:text-blue-500">Hello World (amber by default; blue in only md)</div>
```

**Generated CSS** (for test)
```css
.text-amber-500 {
  color: var(--color-amber-500);
}

@media (min-width: 48rem) and (not (min-width: 64rem)) {
  .md-only\:text-blue-500 {
    color: var(--color-blue-500);
  }
}
```
