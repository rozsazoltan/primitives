# Stack Overflow Question 79513015 — Answers

- Question ID: 79513015
- Question title: Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme, @utility, @variant, @apply, @source, @reference in global.css
- Question URL: https://stackoverflow.com/questions/79513015/tailwind-css-v4-unknown-at-rule-plugin-custom-variant-theme-utility-v
- Question author: Moazzam Sonu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79513027
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79513015/tailwind-css-v4-unknown-at-rule-plugin-custom-variant-theme-utility-v/79513027#79513027
- Question author: Moazzam Sonu

### Answer Markdown

These are custom TailwindCSS directives that CSS IDEs don't understand by default. For VSCode, use the official TailwindCSS IntelliSense extension.

* [TailwindCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VSCode Marketplace

After that, tell VSCode that you want to treat your `.css` files as TailwindCSS. You can do this in the settings under `files.associations` like this:

```json
{
  "files.associations": {
    "*.css": "tailwindcss",
    "*.scss": "tailwindcss",
  },
}
```

* [Recommended VSCode settings for TailwindCSS IntelliSense](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#recommended-vs-code-settings) - GitHub

Since these are just IDE error messages, the code will work as expected if you have properly installed TailwindCSS. However, they can be frustrating, so it is definitely recommended to use the extension.

### Known Issues

* [Auto-completion and suggestions not working with TailwindCSS v4](https://stackoverflow.com/a/79433860/15167500) - StackOverflow

It may happen that the syntax highlighting for the mentioned syntax will not work properly with the solution, this is a known issue:

* [`tailwindlabs/tailwindcss-intellisense` issue #1250](https://github.com/tailwindlabs/tailwindcss-intellisense/issues/1250) - GitHub
