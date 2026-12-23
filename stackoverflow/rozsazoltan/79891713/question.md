# Stack Overflow Question 79891713

- Question ID: 79891713
- Title: New TailwindCSS v4 utilities are not working in v4.1, even though the documentation lists them
- URL: https://stackoverflow.com/questions/79891713/new-tailwindcss-v4-utilities-are-not-working-in-v4-1-even-though-the-documentat
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I tried the utilities available in the documentation, but in a few cases nothing appeared in the compiled CSS. I don't see the expected result in DevTools, as if they don't exist at all:
* [`block-*`](https://tailwindcss.com/docs/block-size) utility for `block-size` property
* [`min-block-*`](https://tailwindcss.com/docs/min-block-size) utility for `min-block-size` property
* [`max-block-*`](https://tailwindcss.com/docs/max-block-size) utility for `max-block-size` property
* [`inline-*`](https://tailwindcss.com/docs/inline-size) utility for `inline-size` property
* [`min-inline-*`](https://tailwindcss.com/docs/min-inline-size) utility for `inline-size` property
* [`max-inline-*`](https://tailwindcss.com/docs/max-inline-size) utility for `max-inline-size` property
* [`font-features-*`](https://tailwindcss.com/docs/font-feature-settings) utility for `font-feature-settings` property

And the types of utilities that existed in v3 but are mentioned as new in v4:
* [`mbs-*`](https://tailwindcss.com/docs/margin) utility for `margin-block-start` property
* [`mbe-*`](https://tailwindcss.com/docs/margin) utility for `margin-block-end` property
* [`pbs-*`](https://tailwindcss.com/docs/padding) utility for `padding-block-start` property
* [`pbe-*`](https://tailwindcss.com/docs/padding) utility for `padding-block-end` property
* [`scroll-mbs-*`](https://tailwindcss.com/docs/scroll-margin) utility for `scroll-margin-block-start` property
* [`scroll-mbe-*`](https://tailwindcss.com/docs/scroll-margin) utility for `scroll-margin-block-end` property
* [`scroll-pbs-*`](https://tailwindcss.com/docs/scroll-padding) utility for `scroll-padding-block-start` property
* [`scroll-pbe-*`](https://tailwindcss.com/docs/scroll-padding) utility for `scroll-padding-block-end` property
* [`inset-s-*`](https://tailwindcss.com/docs/top-right-bottom-left) utility for `inset-inline-start` property
* [`inset-e-*`](https://tailwindcss.com/docs/top-right-bottom-left) utility for `inset-inline-end` property
* [`inset-bs-*`](https://tailwindcss.com/docs/top-right-bottom-left) utility for `inset-block-start` property
* [`inset-be-*`](https://tailwindcss.com/docs/top-right-bottom-left) utility for `inset-block-end` property
* [`border-bs-{color:*}`](https://tailwindcss.com/docs/border-color) utility for `border-block-start-color` property
* [`border-be-{color:*}`](https://tailwindcss.com/docs/border-color) utility for `border-block-end-color` property
* [`border-bs-{width:*}`](https://tailwindcss.com/docs/border-width) utility for `border-block-start-width` property
* [`border-be-{width:*}`](https://tailwindcss.com/docs/border-width) utility for `border-block-end-width` property

I am currently using v4.1. I saw that these weren't included in TailwindCSS v3, but the v4 documentation mentions them. Why aren't they working on v4.1?
