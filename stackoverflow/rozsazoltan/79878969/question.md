# Stack Overflow Question 79878969

- Question ID: 79878969
- Title: Nuxt Fonts does not generate the correct `@font-face` when the font is set as the default font in TailwindCSS v4
- URL: https://stackoverflow.com/questions/79878969/nuxt-fonts-does-not-generate-the-correct-font-face-when-the-font-is-set-as-th
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using the `@nuxt/fonts` package to provide the font declarations. When the package detects a font name, it automatically adds the required `@font-face` rules to the compiled CSS. Based on the tests, it should work with any of the following declarations (with sources shown):
* [it should add declarations for `font-family`](https://github.com/nuxt/fonts/blob/d551db7de7985f2e7849508fc0db52ff6eef820d/test/parse.test.ts#L6-L16)
```css
:root { font-family: 'CustomFont' }
```

* [it should add declarations for `font-family` with CSS variables](https://github.com/nuxt/fonts/blob/d551db7de7985f2e7849508fc0db52ff6eef820d/test/parse.test.ts#L30-L40)
```css
:root { --custom-css-variable: 'CustomFont' }
```

However, it still doesn't work when using a custom variable. In all cases, `--default-font-family` does not work, but `--font-custom` does.
```css
@import 'tailwindcss';

@theme {
  --default-font-family: "Rubik Storm";
  --font-custom: "Comic Sans MS";
}
```

What's the solution for setting default font via `--default-font-family` with `@nuxt/fonts`?
