# Stack Overflow Question 79694773 — Answers

- Question ID: 79694773
- Question title: How to create custom font classes in Tailwind CLI?
- Question URL: https://stackoverflow.com/questions/79694773/how-to-create-custom-font-classes-in-tailwind-cli
- Question author: idknojust
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79694778
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79694773/how-to-create-custom-font-classes-in-tailwind-cli/79694778#79694778
- Question author: idknojust

### Answer Markdown

> Do I need to create a `tailwind.config.js` file for this?

As of v4, the legacy JS-based configuration is deprecated. Instead, a so-called CSS-first configuration has been introduced, which means that all configuration can now be done in CSS without the need for a JS file.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

> How can I configure Tailwind to add such custom font utility classes?

In TailwindCSS v4 using CSS-first configuration, you can add configurations within the `@theme` directive using different namespaces - for fonts, you would use the `--font-*` namespace. Specifically, your example would look like this:

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Default theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs
* [How to customize theme variables by namespaces](https://tailwindcss.com/docs/theme#default-theme-variables) - TailwindCSS v4 Docs
* [How to customize theme fonts by `--font-*` namespace](https://tailwindcss.com/docs/font-family#customizing-your-theme) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@theme {
  --font-montserrat: Montserrat;
}
```

After this, it will work:
```html
<div class="font-montserrat">Text</div>
```
