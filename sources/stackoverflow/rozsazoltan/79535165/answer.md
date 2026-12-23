# Stack Overflow Question 79535165 — Answers

- Question ID: 79535165
- Question title: tailwind v4 custom breakpoint was not successfully applied
- Question URL: https://stackoverflow.com/questions/79535165/tailwind-v4-custom-breakpoint-was-not-successfully-applied
- Question author: evelgaden violet
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79535531
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79535165/tailwind-v4-custom-breakpoint-was-not-successfully-applied/79535531#79535531
- Question author: evelgaden violet

### Answer Markdown

### Problem with specificity

If you take a closer look at your developer console, you'll see that the issue isn't with the breakpoint but with the mobile container placed in the utilities layer, which you're also using in the second example. In this case, a (`mobile-container`) class declared outside the theme layer becomes stronger than TailwindCSS's `max-w-[...]` class and overrides any maximum width (but not stronger than `tablet-container` or `desktop-container`, that's why first example working and second not).

* [CSS: Sepcificity](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity) - MDN Docs
* [CSS: `@layer` specificity order](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs

[![why not working: mobile-contaner too strong][1]][1]

### Solution

Use `@utility` instead of `@layer components` and `@layer utilities` to achieve the correct specificity.
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utilities with `@utility`](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4 update guide

```css
@import "tailwindcss";

@theme {
  --breakpoint-tablet: 250px;
  --breakpoint-desktop: 500px;
}

@utility mobile-container {
  max-width: 317px;
  margin: 0 auto;
}

@utility tablet-container {
  max-width: 658px;
  margin: 0 auto;
}

@utility desktop-container {
  max-width: 1128px;
  margin: 0 auto;
}
```

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/iyBpa6YYTn?file=css)

You see, the specificity order has changed; thanks to `@utility`, it was TailwindCSS, not you, that placed the utilities `mobile-container` class in the compiled CSS.

[![result successfully specificity][2]][2]

You can see that every TailwindCSS default class has become stronger than the declared `@utility`. However, thanks to `@layer` ordering, if you declare the `@layer utilities` yourself, you can create rules that are even stronger than Tailwind CSS's.

```
@layer theme, base, components, utilities;
```


  [1]: https://i.sstatic.net/iVt5eZAj.png
  [2]: https://i.sstatic.net/KwlURlGy.png
