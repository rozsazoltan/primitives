# Stack Overflow Question 79596481 — Answers

- Question ID: 79596481
- Question title: Error with TailwindCSS Utility Class sm:text-[54px] in Next.js Project
- Question URL: https://stackoverflow.com/questions/79596481/error-with-tailwindcss-utility-class-smtext-54px-in-next-js-project
- Question author: Younis Yousaf
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79596495
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79596481/error-with-tailwindcss-utility-class-smtext-54px-in-next-js-project/79596495#79596495
- Question author: Younis Yousaf

### Answer Markdown

Starting with TailwindCSS v4, there have been many breaking changes. You can find detailed explanations in other questions:
* [Install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Problem after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* **[How to install TailwindCSS v4 with Next.js](https://stackoverflow.com/a/79500392/15167500)** - StackOverflow (recommended for Next.js)
* [How to install TailwindCSS v4 with React & Vite](https://stackoverflow.com/a/79500392/15167500) - StackOverflow

Briefly, for you:
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Removed `tailwind.config.js`; New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

```none
npm install tailwindcss@4 @tailwindcss/postcss postcss
```

Then you can easily integrate TailwindCSS to `postcss.config.mjs` using the `@tailwindcss/postcss` plugin released from v4 like this:
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

There is no need for a `tailwind.config.js` file. Starting from v4, it is being phased out and replaced with a new CSS-first configuration approach.

There is no need for any `@tailwind` directives either; instead, a single import is sufficient. Import TailwindCSS to main `global.css`:
```css
@import "tailwindcss";
```

After completing the proper installation, the class should exist and work correctly.
