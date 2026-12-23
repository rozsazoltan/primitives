# Stack Overflow Question 79442528 — Answers

- Question ID: 79442528
- Question title: TailwindCSS Styles Not Applying in Vite Component Library
- Question URL: https://stackoverflow.com/questions/79442528/tailwindcss-styles-not-applying-in-vite-component-library
- Question author: Zaid Masri
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79442753
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79442528/tailwindcss-styles-not-applying-in-vite-component-library/79442753#79442753
- Question author: Zaid Masri

### Answer Markdown

Within CSS, import the necessary extra styles like this:

```css
@import "tailwindcss";
@import "@massmarketlabs/components-core/dist/assets/main.css";
```

From v4 onwards, it's advisable to place such classes under the native CSS cascade if you want TailwindCSS classes to still be able to override them.

```css
@import "tailwindcss";
@import "@massmarketlabs/components-core/dist/assets/main.css" layer(base);
```

* [Cascade layers](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Cascade_layers) - MDN Docs
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow
