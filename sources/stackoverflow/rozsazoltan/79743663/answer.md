# Stack Overflow Question 79743663 — Answers

- Question ID: 79743663
- Question title: How to use @apply in Tailwind v4?
- Question URL: https://stackoverflow.com/questions/79743663/how-to-use-apply-in-tailwind-v4
- Question author: van_folmert
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743713
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79743663/how-to-use-apply-in-tailwind-v4/79743713#79743713
- Question author: van_folmert

### Answer Markdown

In fact, the primary recommendation from the creator of TailwindCSS is not to use `@apply`. Instead, use native CSS and achieve the required color codes or values through variables. The main goal of TailwindCSS is to provide styling through inline classes. I only mentioned this because if you don't force local formatting on the header, and instead simply apply `bg-neutral-0` to the header element, it will work without issues.

Now, let's deal with `@apply`. If you use `@reference "tailwindcss";`, you only have access to the default values, not the ones you defined yourself. To access your own values, such as `--color-neutral-0`, you need to reference your main CSS file, just like you did in the first line, and this has to be done with a relative reference.

* [Sass and TailwindCSS v4 don't work together, but can be used separately - How to use with CSS modules (`*.module.css` and `<style>`), `@reference`, `@apply`](https://stackoverflow.com/a/79767026/15167500)

**./assets/styles/scss/main.scss**
```css
$primary: #42b883;

body {
  background: $primary;
}
```

**./assets/styles/css/tailwind.css**
```css
@import "tailwindcss";

@theme {
  --color-neutral-0: #111;
}
```

You need to include `styles.scss` and `tailwind.css` as separate files in the project. They must not interact with each other or be nested into one another.

**./assets/main.ts**
```js
import "./styles/scss/main.scss";
import "./styles/css/tailwind.css";
```

**Header.vue**
```html
<style lang="postcss">
@reference "./../../assets/styles/css/tailwind.css";

header {
  @apply bg-neutral-0;
}
</style>
```

I fully agree with [Wongjn's explanations](https://stackoverflow.com/a/79743677/15167500). If you set it up so that you can reference a CSS file, since [TailwindCSS does not officially support Sass, Less, or Stylus preprocessors](https://stackoverflow.com/a/79403000/15167500), the relative reference will solve your problem. However, instead of using a relative reference, I would create a reference to `tailwind.css` in `package.json` and use that in `@reference`. This way, the result will be much cleaner.

* [Use Vite aliases with TailwindCSS `@reference` directive](https://stackoverflow.com/a/79687963/15167500)

**package.json**
```json
// package.json
{
  "imports": {
    "#tailwind.css": "./assets/styles/css/tailwind.css"
  },
} 
```

**Header.vue**
```html
<style lang="postcss">
@reference "#tailwind.css";

header {
  @apply bg-neutral-0;
}
</style>
```
