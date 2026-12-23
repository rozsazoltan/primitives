# Stack Overflow Question 79591709 — Answers

- Question ID: 79591709
- Question title: Tailwind@4 can no able in Storybook@8
- Question URL: https://stackoverflow.com/questions/79591709/tailwind4-can-no-able-in-storybook8
- Question author: shan zi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79592511
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79591709/tailwind4-can-no-able-in-storybook8/79592511#79592511
- Question author: shan zi

### Answer Markdown

### TailwindCSS v4 with PostCSS

As mentioned in the official TailwindCSS documentation, you need to use a modular configuration file. Use **`postcss.config.mjs`** instead of `postcss.config.js`.

* [Install TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs

### TailwindCSS v4 with Vite

Although it's not directly related to the question, it's a useful piece of information: If you're using Vite, starting from TailwindCSS v4, you have the option to install TailwindCSS directly integrated into Vite without using PostCSS.

* [Install TailwindCSS v4 with Vite without PostCSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs

```none
npm uninstall postcss @tailwindcss/postcss
npm install tailwindcss @tailwindcss/vite
```

The `postcss.config.(m)js` file is no longer needed and can be deleted. Instead, you need to add the following to `vite.config.js`:

```js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    vue(),
  ],
})
```

### Module

I don't quite understand the question - the module type part -, but it's recommended to add `"type": "module"` to your `package.json`. TailwindCSS v4 won't work in non-module packages. This is the future.
