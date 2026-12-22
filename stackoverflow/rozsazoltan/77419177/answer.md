# Stack Overflow Question 77419177 — Answers

- Question ID: 77419177
- Question title: Tailwind CSS height screen in mobile browser
- Question URL: https://stackoverflow.com/questions/77419177/tailwind-css-height-screen-in-mobile-browser
- Question author: Parviz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79026335
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77419177/tailwind-css-height-screen-in-mobile-browser/79026335#79026335
- Question author: Parviz

### Answer Markdown

As [@Rico mentioned](https://stackoverflow.com/a/77490743/15167500), instead of using [`h-screen`](https://tailwindcss.com/docs/height#viewport-height) (_height: 100vh_), you can use [`h-[100dvh]`](https://tailwindcss.com/docs/height#arbitrary-values) (_height: 100dvh_). Tailwind CSS injected this into the default template in [PR #11317](https://github.com/tailwindlabs/tailwindcss/pull/11317), so you can now refer to the [`h-dvh`](https://tailwindcss.com/docs/height#dynamic-viewport-height) (_similarly height: 100dvh_) class.

* [tailwindcss PR #11317](https://github.com/tailwindlabs/tailwindcss/pull/11317) - GitHub
* [Dynamic Viewport Height: `h-dvh`](https://tailwindcss.com/docs/height#dynamic-viewport-height) - Tailwind CSS Docs
* [Large Viewport Height: `h-lvh`](https://tailwindcss.com/docs/height#large-viewport-height) - Tailwind CSS Docs
* [Small Viewport Height: `h-svh`](https://tailwindcss.com/docs/height#small-viewport-height) - Tailwind CSS Docs
