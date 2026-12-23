# Stack Overflow Question 79673993 — Answers

- Question ID: 79673993
- Question title: chakra-ui overwrites TailwindCSS utilities/classes
- Question URL: https://stackoverflow.com/questions/79673993/chakra-ui-overwrites-tailwindcss-utilities-classes
- Question author: ok i
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79674300
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79673993/chakra-ui-overwrites-tailwindcss-utilities-classes/79674300#79674300
- Question author: ok i

### Answer Markdown

**TL;DR**: _You need to use the correct layer order (explanation below), like this:_

```css
@layer reset, tokens, theme, base, recipes, components, utilities;
```

### Chakra UI with TailwindCSS. Sure?

The first and most important thing I'd point out is that Chakra UI wasn't designed to be used with Tailwind CSS, so using them together is somewhat discouraged.

* [Comparison](https://v2.chakra-ui.com/getting-started/comparison) - Chakra UI Docs

Instead, you might want to try a fully TailwindCSS-based system like [ShadCN](https://ui.shadcn.com/) or [DaisyUI](https://daisyui.com/).

### `@layer`

I assume you're using TailwindCSS v4. TailwindCSS v4 handles layers properly by default. It's important to understand that CSS layers have a priority order, but so-called 'unlayered' styles (those not assigned to any layer) will always take precedence over any layered styles. You can read more about that here:

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description)
* [How to prevent TailwindCSS styles from overriding host-page styles and vice versa?](https://stackoverflow.com/a/79520459/15167500)
* [What is the purpose of the Tailwind @layer directive?](https://stackoverflow.com/a/79558193/15167500)

So, TailwindCSS implicitly declares the following in the background through `@import 'tailwindcss';`:
```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

* [When you import `tailwindcss`; what injected automatically](https://tailwindcss.com/docs/preflight#overview) - TailwindCSS v4 Docs
* [Preflight from TailwindCSS v4](https://stackoverflow.com/a/79430661/15167500) - StackOverflow

And Chakra UI does it like this:
```css
@layer reset, base, tokens, recipes;
```

* [Layer Order](https://chakra-ui.com/docs/styling/cascade-layers#layer-order) - Chakra UI Docs

### Solution #1 - CSS Specificity by properly layer ordering (recommended)

* [CSS Specificity](https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity) - MDN Docs
* [Why is the first class more important than the latter?](https://stackoverflow.com/a/79418220/15167500) - StackOverflow

So it's clear that Chakra UI's reset layer has the highest priority, followed by everything else. Since TailwindCSS also includes a CSS reset called Preflight, this isn't entirely necessary. But we're essentially trying to merge two tools that were designed independently of each other.

Let's reduce the strength of the reset layer (**solution** instead of `@import "tailwindcss";`):

**style.css**
```css
@layer reset, tokens, theme, base, recipes, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

#### Disable preflight in ChakraUI

Extra: It may be worth disabling ChakraUI's preflight system, since TailwindCSS has its own, [as ok_i suggested](https://stackoverflow.com/a/79752126/15167500).

**style.css**
```css
@layer tokens, theme, base, recipes, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

**theme.ts**
```js
export const system = createSystem(defaultConfig, {
  preflight: false, // Can disable ChakraUI's preflight
})
```

#### Disable preflight in TailwindCSS

Alternatively, you can disable TailwindCSS's preflight if you prefer to use ChakraUI's instead.

**style.css**
```css
@layer reset, tokens, theme, base, recipes, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
/* @import "tailwindcss/preflight.css" layer(base); */ /* Can disable TailwindCSS's preflight */
@import "tailwindcss/utilities.css" layer(utilities);
```

**theme.ts**
```js
export const system = createSystem(defaultConfig, {
  preflight: true,
})
```

### Solution #2 - Disable layers in both dependencies

Or disable layers in both systems (which I wouldn't recommend):

**style.css**
```css
/* instead of @import "tailwindcss" */
@import "tailwindcss/theme.css"; /* without layer(theme) */
@import "tailwindcss/preflight.css"; /* without layer(base) */
@import "tailwindcss/utilities.css"; /* without layer(utilities) */
```

* [Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

**theme.ts**
```js
export const system = createSystem(defaultConfig, {
  disableLayers: true,
})
```

* [Disabling Layers](https://chakra-ui.com/docs/styling/cascade-layers#disabling-layers)
