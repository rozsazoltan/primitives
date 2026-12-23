# Stack Overflow Question 79525926 — Answers

- Question ID: 79525926
- Question title: How to log theme values in a Next.js app using TailwindCSS 4?
- Question URL: https://stackoverflow.com/questions/79525926/how-to-log-theme-values-in-a-next-js-app-using-tailwindcss-4
- Question author: GʀᴜᴍᴘʏCᴀᴛ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79527142
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79525926/how-to-log-theme-values-in-a-next-js-app-using-tailwindcss-4/79527142#79527142
- Question author: GʀᴜᴍᴘʏCᴀᴛ

### Answer Markdown

There is currently no alternative to this solution (yet) in TailwindCSS v4. However, there is ongoing discussion about it:

* [tailwindlabs/tailwindcss# 14764](https://github.com/tailwindlabs/tailwindcss/discussions/14764)

I'm not sure what the end goal is, but for example, you can access the colors like this:

```js
import colors from 'tailwindcss/colors'
```

* [Source: `packages/tailwindcss/package.json` line 26-29](https://github.com/tailwindlabs/tailwindcss/blob/main/packages/tailwindcss/package.json#L26-L29)

Or for every parameter of the default theme, like this:

```js
import defaultTheme from 'tailwindcss/defaultTheme'
```

* [Source: `packages/tailwindcss/package.json` line 42-45](https://github.com/tailwindlabs/tailwindcss/blob/main/packages/tailwindcss/package.json#L42-L45)

Unfortunately, these are just partial solutions to the whole issue, and there is currently no real alternative.
