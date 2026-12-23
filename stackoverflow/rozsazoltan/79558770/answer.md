# Stack Overflow Question 79558770 — Answers

- Question ID: 79558770
- Question title: Adding Custom Font from local to Next.js 15 and Tailwind CSS 4
- Question URL: https://stackoverflow.com/questions/79558770/adding-custom-font-from-local-to-next-js-15-and-tailwind-css-4
- Question author: user30123003
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79559105
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79558770/adding-custom-font-from-local-to-next-js-15-and-tailwind-css-4/79559105#79559105
- Question author: user30123003

### Answer Markdown

### Solution: CSS-first configuration with `@theme` directive

Your description was written for TailwindCSS v3. You're right, starting from v4, there's no need for `tailwind.config.js`.

* [`vercel/next.js` #75384: Docs: Outdated tailwind docs for the tailwind v4 release](https://github.com/vercel/next.js/issues/75384) - GitHub
* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog

Instead, they introduced a CSS-first configuration approach with many useful and simple directives. Here's how you can add a font:

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

**./src/styles/globals.css**
```css
@theme {
  --font-display: "Satoshi", "sans-serif";
}
```

You can customize our theme using the `@theme` directive, which previously had to be done under the `extends.theme` key in `tailwind.config.js`. I've attached the table to different namespaces - for fonts, you can use `--font-*`.

Specifically, adding your font:

**./src/styles/globals.css**
```css
@theme {
  --font-dinround: var(--font-dinround);
}
```

### Alternative: legacy JavaScript-based configuration

In addition, Tailwind v4 still includes the legacy JavaScript-based configuration, although I recommend trying out the new CSS-first approach; it's likely they won't maintain two separate configuration types in the future. For the legacy JavaScript-based configuration, follow this:

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
