# Stack Overflow Question 79622332 — Answers

- Question ID: 79622332
- Question title: DaisyUI and TailwindCSS min-h-0 for collapse component
- Question URL: https://stackoverflow.com/questions/79622332/daisyui-and-tailwindcss-min-h-0-for-collapse-component
- Question author: Tomo Česnik
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79624562
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79622332/daisyui-and-tailwindcss-min-h-0-for-collapse-component/79624562#79624562
- Question author: Tomo Česnik

### Answer Markdown

Although using `!important` can often lead to quick results, it's worth digging deeper into the issue to find a solution with the appropriate specificity, without relying on `!important`.

Let's take a look at the `.collapse` styling. It appears that `min-height` is defined in two cases:
* A `3.75rem` value is applied to checkbox/radio input elements.
* A `fit-content` value is applied when these input fields are in a checked state.

```css
.collapse {
  /* ... */
  > input:is([type="checkbox"], [type="radio"]) {
    grid-column-start: 1;
    grid-row-start: 1;
    appearance: none;
    opacity: 0;
    z-index: 1;
    width: 100%;
    padding: 1rem;
    padding-inline-end: 3rem;
    min-height: 3.75rem; /* HERE */
    transition: background-color 0.2s ease-out;
  }
 
  /* ... */

  &:is([open], :focus:not(.collapse-close)) > .collapse-content, &:not(.collapse-close) > :where(input:is([type="checkbox"], [type="radio"]):checked ~ .collapse-content) {
    visibility: visible;
    min-height: fit-content; /* HERE */
  }

  /* ... */
}
.collapse {
  visibility: collapse;
}
```

Additionally, the `.collapse-title` has a fixed value of `3.75rem` on its own.
```css
.collapse-title {
  grid-column-start: 1;
  grid-row-start: 1;
  position: relative;
  width: 100%;
  padding: 1rem;
  padding-inline-end: 3rem;
  min-height: 3.75rem; /* HERE */
  transition: background-color 0.2s ease-out;
}
```

That's why [@Pouya suggested the two solutions](https://stackoverflow.com/a/79623928/15167500) provided: (1.) using a class with `!important` or (2.) overriding it in CSS with appropriate specificity.

I don't quite understand why `min-height` is set to a fixed value of `3.75rem`. Considering that TailwindCSS v4 targets modern browsers (and consequently DaisyUI v5, which is built on TailwindCSS v4),

* [Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs

I would use the `1lh` unit to control height throughout the entire project - if such height enforcement is truly necessary.

* [Line height units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units#line_height_units) - MDN Docs
* [Can I use `lh` unit?](https://caniuse.com/mdn-css_types_length_lh) - Browser Support List

```css
.collapse {
  > input,
  > .collapse-title {
    min-height: 1lh;
  }
}
```

* [TailwindCSS Playground](https://play.tailwindcss.com/vozh54caSy?file=css)
* [`saadeghi/daisyui` #3885 The height of the collapse input/title](https://github.com/saadeghi/daisyui/issues/3885) - GitHub
