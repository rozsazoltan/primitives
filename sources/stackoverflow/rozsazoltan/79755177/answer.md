# Stack Overflow Question 79755177 — Answers

- Question ID: 79755177
- Question title: How do you overwrite DaisyUI component's style in a CSS file
- Question URL: https://stackoverflow.com/questions/79755177/how-do-you-overwrite-daisyui-components-style-in-a-css-file
- Question author: hubvill
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79755359
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79755177/how-do-you-overwrite-daisyui-components-style-in-a-css-file/79755359#79755359
- Question author: hubvill

### Answer Markdown

### Override DaisyUI component's style inside CSS file

DaisyUI places its styles not in the components layer, but in the utilities layer. This is important because in TailwindCSS, the utilities layer is stronger than the components layer by default. So `@import "tailwindcss";` means:

* [Base styles: Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css" layer(utilities);
```

So you also need to override it in the utilities layer. But you have to create a CSS rule with stronger specificity than DaisyUI's. In TailwindCSS v4, CSS written inside `@layer utilities { ... }` is no longer processed by TailwindCSS, so it won't place your custom utilities at the end of the file. Instead, use the `@utility` directive (**recommended**):

* [Upgrade guide: Adding custom utilities](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v4 Docs

```css
@utility input {
  font-size: 20px;
}
```

* [Working example in TailwindPlay with `@utility`](https://play.tailwindcss.com/4DQU5cudkr?file=css) - Playground (**recommended**)

Another option, if you don't want to use the new directive, is to simply declare our own styles with stronger CSS specificity so that they always take precedence. I don't recommend this solution, I just want to highlight the importance of CSS specificity:

```css
@layer utilities {
  .input {
    & {
      font-size: 20px;
    }
  }
}
```

* [Working example in TailwindPlay with stronger CSS specificity](https://play.tailwindcss.com/WC8ZCa18Y7?file=css) - Playground

### Using `@apply`

You can also use TailwindCSS's own utilities with the help of `@apply`:

```css
@utility input {
  @apply text-2xl;
}
```

* [Working example in TailwindPlay with `@utility` & `@apply`](https://play.tailwindcss.com/7hYdDCz4rO?file=css) - Playground

Or rather, just reference it with a variable (**recommended**):

```css
@utility input {
  font-size: var(--text-2xl);
  line-height: var(--tw-leading, var(--text-2xl--line-height));
}
```

* [Working example in TailwindPlay with `@utility` & `@apply`](https://play.tailwindcss.com/dhFBaYlXv2?file=css) - Playground

### Inline override with utilities

Or simply, right at the point of use in the HTML, with inline utilities - just as TailwindCSS originally intends, so that CSS files need to be used as little as possible:

```html
<input type="text" class="input input-info text-[20px]" value="Hello World" />
```

```html
<input type="text" class="input input-info text-2xl" value="Hello World" />
```

**Note**: _Although it may seem unreasonable if you want to override it in more than one place, the goal of TailwindCSS is to declare components once with inline utilities, and then reuse those already declared components. So if you want to override it in more than one place, you most likely have a central input field where you can apply the override - and that is also the correct approach._

But if for some reason you also want to override with utilities AND still want to provide a default value, that alone is impossible. You need an extra helper variable in the `text-*` utility to indicate that you want to override the font-size with a utility, and therefore don't want to apply the default value - something like this:

* [Working example in TailwindPlay with default value and utilities by variable](https://play.tailwindcss.com/vODn7jmVSB?file=css) - Playground

```css
@utility text-* {
  --tw-font-size: --value(--text-*);
}

@utility input {
  font-size: var(--tw-font-size, 20px);
}
```

```html
Font size will be 5xl:
<input type="text" class="input input-info text-5xl" value="Hello World" />

Font size will be 20px:
<input type="text" class="input input-error" value="Hello World" />
```
