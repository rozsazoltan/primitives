# Stack Overflow Question 79323991

- Question ID: 79323991
- Title: How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?
- URL: https://stackoverflow.com/questions/79323991/how-is-it-possible-to-specify-a-safelist-in-tailwindcss-v4-is-it-possible-to-li
- Question author: radzi0_0
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How to make a `safelist` in TailwindCSS v4?

As of now tailwind v4 preferable configuration is to use CSS. Not a `.config.js` anymore. But even if I use the JS-based configuration, the `safelist` property is already disabled in it and can no longer be used from v4 onwards.

In v3 in a file `tailwind.config.js` we could do:
```js
export default {
  safelist: [
    {
      pattern: /grid-cols-+/,
      variants: ["sm", "md", "lg", "xl"],
    },
  ],
}
```

Now my workaround is to use a dummy-styled, invisible html or combinations of CSS styles with `@apply sm:grid-cols-1 sm:grid-cols-2 lg:grid-cols-1`... etc. Unfortunately this is what my UI and user options are done.

Have they dropped this feature? Can this be done "easly" in the TailwindCSS v4? 
