# Stack Overflow Question 79879288

- Question ID: 79879288
- Title: Nuxt Fonts with TailwindCSS v4 not loaded if using `@theme inline` instead of `@theme`
- URL: https://stackoverflow.com/questions/79879288/nuxt-fonts-with-tailwindcss-v4-not-loaded-if-using-theme-inline-instead-of
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to use Nuxt Fonts to ensure that the appropriate @font-face rules are generated for my fonts. The documentation claims that for v4 I don't need to use the `processCSSVariables` option and that I should just do this:

* https://fonts.nuxt.com/get-started/usage#v4

```css
@theme {
  --font-sans: "Roboto", sans-serif;
}
```

However, I don't want to provide the `"Roboto", sans-serif` value via a variable; instead, using `@theme inline`, I want TailwindCSS to inline the requested font names directly into the compiled CSS in place of the variable. In this case, though, Nuxt Fonts does not add the required `@font-face`.

* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/q/79705933/15167500)

```css
@theme inline {
  --font-sans: "Roboto", sans-serif;
}
```

Why doesn't Nuxt Fonts work when using `@theme inline` instead of `@theme`?
