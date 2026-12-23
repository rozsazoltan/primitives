# Stack Overflow Question 79660236 — Answers

- Question ID: 79660236
- Question title: DaisyUI not working in Next.js 14 with Tailwind CSS 4.1.8 - Tailwind config file created manually
- Question URL: https://stackoverflow.com/questions/79660236/daisyui-not-working-in-next-js-14-with-tailwind-css-4-1-8-tailwind-config-file
- Question author: FatemehSayad
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79660241
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79660236/daisyui-not-working-in-next-js-14-with-tailwind-css-4-1-8-tailwind-config-file/79660241#79660241
- Question author: FatemehSayad

### Answer Markdown

### Breaking Changes from TailwindCSS v4

> I noticed that the tailwind.config.ts file was not generated automatically, so I created it manually

Good catch, but the solution was wrong. It's important to check the breaking changes before manually intervening. Since v4, Tailwind no longer uses `tailwind.config.js`. And there are many other breaking changes compared to v3 - here are some useful links:
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

### DaisyUI v5 (for TailwindCSS v4)

It looks like you did everything right, except you didn't add the DaisyUI plugin in v4.

* [Install DaisyUI as a Tailwind plugin](https://daisyui.com/docs/install/)
* [How to config DaisyUI](https://daisyui.com/docs/config/)

**global.css**
```css
@import "tailwindcss";
@plugin "daisyui";
```

Besides, I see you're loading TailwindCSS with PostCSS - make sure you've added the Tailwind PostCSS plugin to the `postcss.config.mjs` file (important: it has an `.mjs` extension).

* [Get started TailwindCSS with PostCSS](https://tailwindcss.com/docs/installation/using-postcss)

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

### TailwindCSS v3 with DaisyUI v4 (not recommended)

If you want to use TailwindCSS v3, only DaisyUI v4 is compatible with it, and they will no longer receive future support. These need to be installed with specific versions, and you'll have to rely on older documentation.

* [Get started TailwindCSS v3 with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss)
* [Install DaisyUI v4](https://v4.daisyui.com/docs/install/)
