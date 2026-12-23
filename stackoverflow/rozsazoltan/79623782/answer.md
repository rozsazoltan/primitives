# Stack Overflow Question 79623782 — Answers

- Question ID: 79623782
- Question title: Deploy not showing Tailwind classes in Nuxt3
- Question URL: https://stackoverflow.com/questions/79623782/deploy-not-showing-tailwind-classes-in-nuxt3
- Question author: Lorenzo Tripodi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79623806
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79623782/deploy-not-showing-tailwind-classes-in-nuxt3/79623806#79623806
- Question author: Lorenzo Tripodi

### Answer Markdown

Since January 2025, TailwindCSS v4 has been released, and its installation process has changed completely. It includes many breaking changes. AI-generated suggestions have been inaccurate ever since. Always follow the official documentation.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

The `tailwind.config.js` file has been removed and replaced with a CSS-first configuration approach.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

For Nuxt.js, these are the installation steps:

* [Install TailwindCSS with Nuxt.js](https://tailwindcss.com/docs/installation/framework-guides/nuxt) - TailwindCSS v4 Docs

Delete the `tailwind.config.js` file, then install the following dependencies:

```none
npm install tailwindcss @tailwindcss/vite
```

Starting with v4, TailwindCSS offers a direct Vite plugin, so PostCSS is no longer required and can be removed.

```none
npm remove postcss postcss-import autoprefixer
```

Add the Vite plugin to your `nuxt.config.ts`:
```js
import tailwindcss from "@tailwindcss/vite"; // HERE

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  vite: {
    plugins: [
      tailwindcss(),                         // HERE
    ],
  },
});
```

The `@tailwind` directive has been removed, so delete it from `tailwind.css`. Instead, add the following to `tailwind.css`:

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

```css
@import "tailwindcss";
```

Also, add the `./assets/css/tailwind.css` file to your `nuxt.config.ts`:
```js
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  css: ['~/assets/css/tailwind.css'], // HERE
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
});
```

Now working successfully:

```none
npm run dev
```

Other related questions:
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [How is it possible to specify a safelist in TailwindCSS v4? Is it possible to list patterns and variants instead of full class names?](https://stackoverflow.com/a/79406229/15167500) - StackOverflow
* [Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme in global.css](https://stackoverflow.com/a/79513027/15167500) - StackOverflow
