# Stack Overflow Question 79863796 — Answers

- Question ID: 79863796
- Question title: How to correctly define next/font in Next.js Pages Router with Tailwind v4's in-css configuration?
- Question URL: https://stackoverflow.com/questions/79863796/how-to-correctly-define-next-font-in-next-js-pages-router-with-tailwind-v4s-in
- Question author: Qwerty
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79863807
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79863796/how-to-correctly-define-next-font-in-next-js-pages-router-with-tailwind-v4s-in/79863807#79863807
- Question author: Qwerty

### Answer Markdown

According to the documentation, **Next.js does not rely on the `--default-font-family` value**; instead, it recommends applying `font-sans` to the main `<main>` element, so that all inner elements inherit `font-sans`, that is, `--font-inter`. And since the class containing the variable was defined on the element itself, it is not accessible to the global CSS in reverse.

```html
<main className={`${inter.variable} ${roboto_mono.variable} font-sans`}>
  <Component {...pageProps} />
</main>
```

To make it exist, you would need to create the `--font-inter` variable in the global CSS before using `inter.variable`. With `@property`, you should be able to access the --font-inter value globally later on:

```css
@property --font-inter {
  syntax: '<string>';
  initial-value: "Inter", sans-serif;
  inherits: true;
}
```

Another option, if you insist on using `--default-font-family`, is to redefine it directly:

```css
@theme {
  --default-font-family: "Inter", sans-serif;
}
```
