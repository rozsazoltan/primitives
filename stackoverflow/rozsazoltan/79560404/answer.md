# Stack Overflow Question 79560404 — Answers

- Question ID: 79560404
- Question title: TailwindCSS v4 responsive and custom CSS not applied
- Question URL: https://stackoverflow.com/questions/79560404/tailwindcss-v4-responsive-and-custom-css-not-applied
- Question author: 827 men
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79560415
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79560404/tailwindcss-v4-responsive-and-custom-css-not-applied/79560415#79560415
- Question author: 827 men

### Answer Markdown

### What's layers

Since v4, CSS layers play a significant role.

> The `@layer` CSS [at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_syntax/At-rule) is used to declare a cascade layer and can also be used to define the order of precedence in case of multiple cascade layers.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs

Unlayered styles like `.catpc` and `.catmobile` will always be stronger than the TailwindCSS classes. Place them in the base/components layer to make them weaker.

* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs

```css
@import 'tailwindcss';

@layer base {
  .catpc {
    /* ... */
  }
  
  .catmobile {
    /* ... */
  }
}
```

* [What is the purpose of the TailwindCSS `@layer` directive?](https://stackoverflow.com/a/79558193/15167500) - StackOverflow
* [TailwindCSS v4 custom breakpoint was not successfully applied](https://stackoverflow.com/a/79535531/15167500) - StackOverflow

### Utilities in TailwindCSS

I don't know the purpose of these two classes. But yes, you can also use the new `@utility` directive [mentioned by @leodev](https://stackoverflow.com/a/79560442/15167500), which is intended to replace `@layer components` and `@layer utilities`. With the `@utility` directive, TailwindCSS can automatically place your classes into the appropriate place in the compiled CSS.

* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utilities](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4

```css
@import 'tailwindcss';

@utility catpc {
  /* ... */
}
  
@utility catmobile {
  /* ... */
}
```

* [Utility specificity changes in v4](https://stackoverflow.com/a/79497819/15167500) - StackOverflow
* [TailwindCSS v4 how to override only a property](https://stackoverflow.com/a/79518140/15167500) - StackOverflow
* [Trying to apply `hover:` to a Tailwind CSS custom-class I made, but it doesn't seems to work](https://stackoverflow.com/a/79545919/15167500) - StackOverflow
