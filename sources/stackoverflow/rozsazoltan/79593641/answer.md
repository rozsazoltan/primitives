# Stack Overflow Question 79593641 — Answers

- Question ID: 79593641
- Question title: Tailwind CSS custom colors and standard colors not working in Next.js 15 project
- Question URL: https://stackoverflow.com/questions/79593641/tailwind-css-custom-colors-and-standard-colors-not-working-in-next-js-15-project
- Question author: ryuma
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79593743
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79593641/tailwind-css-custom-colors-and-standard-colors-not-working-in-next-js-15-project/79593743#79593743
- Question author: ryuma

### Answer Markdown

Starting from TailwindCSS v4, there is no need for a `tailwind.config.js` file anymore; it has become obsolete. Instead, a CSS-first configuration approach was introduced. I can see that you're already applying this in your `globals.css` file using the `@theme` directive.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

> But the `bg-suki-light` background color isn't being applied. Standard Tailwind colors like `bg-red-500` aren't working either.

The reason for this is that you incorrectly declared the color namespace in the `@theme`. You can find the available namespaces here:
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

The correct way to declare the color is using `color` instead of `colors`:
```css
@import "tailwindcss";

@theme {
  --color-suki-light: #f6fdff; /* --color-... instead of --colors-... */
}
```

Extra: It's recommended to place default styles under `@layer base`, because your current `unlayered` body styling is stronger than TailwindCSS's (since starting from v4, layers are used). This way, later on, you won’t have issues trying to override the body or other class styles if you continue to declare them without a layer.
* [TailwindCSS v4 responsive and custom CSS not applied](https://stackoverflow.com/a/79560415/15167500) - StackOverflow
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow

```css
:root {
  --background: #ffffff;
  --foreground: #171717;
}
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

@layer base {
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: Arial, Helvetica, sans-serif;
  }
}
```
