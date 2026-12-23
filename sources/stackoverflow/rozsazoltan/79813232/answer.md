# Stack Overflow Question 79813232 — Answers

- Question ID: 79813232
- Question title: How to define variables with the new version of Nativewind v4?
- Question URL: https://stackoverflow.com/questions/79813232/how-to-define-variables-with-the-new-version-of-nativewind-v4
- Question author: Raphaël Miroir
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79816401
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79813232/how-to-define-variables-with-the-new-version-of-nativewind-v4/79816401#79816401
- Question author: Raphaël Miroir

### Answer Markdown

Just read docs for new CSS-first configuration:
* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* https://tailwindcss.com/docs/theme#overview

The `postcss.config.mjs` file is correct for adding the plugin but incorrect for declaring colors and other settings. So, when using the PostCSS plugin in v4, your `postcss.config.mjs` should look like this:
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500)
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

Delete the `tailwind.config.js` file.
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
  * [Adding an external source or a package from within node_modules 
* [New CSS-first configuration option in v4 (`@theme`, `@custom-variant`, `@utility`)](https://stackoverflow.com/a/79383770/15167500)

Place the configuration inside your main CSS file:
* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500)
* [New CSS-first configuration with new directives](https://stackoverflow.com/a/79383770/15167500)
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

```css
@import "tailwindcss";

@theme {
  --color-primary: #1149ff;
  --color-tint: #242424;
  --color-tintLight: #949494;
  --color-background: #020202;
  --color-card: #121212;
  --color-border: #2c2c2c;
}
```

Extra: I don't recommend naming colors based on their usage, because you end up working with awkward utilities like `border-border`. This doesn't clearly convey the color to other developers working with you, and you always have to keep the color palette in mind - but that's just my personal opinion.

If you want to prevent a `border` color from being used, for example, as `bg-border`, you can restrict it using undocumented namespaces:
* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)

```css
@import "tailwindcss";

@theme {
  --color-primary: #1149ff;
  --color-tint: #242424;
  --color-tintLight: #949494;
  --background-color-background: #020202; /* enable only bg-background, disable text-background, border-background, etc. */
  --color-card: #121212;
  --border-color-border: #2c2c2c; /* enable only border-border, disable text-border, background-border, etc. */
}
```
