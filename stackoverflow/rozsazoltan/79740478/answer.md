# Stack Overflow Question 79740478 — Answers

- Question ID: 79740478
- Question title: TailwindCSS custom color not working in Next.js
- Question URL: https://stackoverflow.com/questions/79740478/tailwindcss-custom-color-not-working-in-next-js
- Question author: Sophie L.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79740718
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79740478/tailwindcss-custom-color-not-working-in-next-js/79740718#79740718
- Question author: Sophie L.

### Answer Markdown

For Next.js, starting from TailwindCSS v4, you need to install it with the `@tailwindcss/postcss` plugin as the documentation suggests:
* [Install Tailwind CSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

Related:
* [Invalid PostCSS Plugin found using TailwindCSS v4](https://stackoverflow.com/a/79676077/15167500)
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

If the installation is perfect, then the next step - which for you should always be the first when detecting a CSS issue after a correct installation - is to check in DevTools whether the class was actually "generated", and if so, why its styling isn't being applied (it's usually dimmed or crossed out if something overrides it). Always should use `@layer`s. A common mistake is that reset CSS files are too strong without a layer:
* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500)

Additionally, in both TailwindCSS v3 and v4, VSCode does not recognize TailwindCSS's special syntax. This is handled by an official extension, but this is a duplicate question:
* [Tailwind CSS v4 - Unknown at rule `@plugin`, `@custom-variant`, `@theme`, `@utility`, `@variant`, `@apply`, `@source`, `@reference` in global.css](https://stackoverflow.com/a/79513027/15167500)
