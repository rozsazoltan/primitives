# Stack Overflow Question 79742523 — Answers

- Question ID: 79742523
- Question title: Issue with Loading HeroUI Styles in Electron with Vite, Tailwind CSS v4, and React
- Question URL: https://stackoverflow.com/questions/79742523/issue-with-loading-heroui-styles-in-electron-with-vite-tailwind-css-v4-and-rea
- Question author: InfinityX
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79742605
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79742523/issue-with-loading-heroui-styles-in-electron-with-vite-tailwind-css-v4-and-rea/79742605#79742605
- Question author: InfinityX

### Answer Markdown

Follow the installation guides instead.
* [**Electron-vite + React + Tailwindcss v4**](https://stackoverflow.com/a/79562636/15167500)
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)

If you use TailwindCSS with Vite, you no longer need PostCSS.
* [Get started with TailwindCSS v4 using Vite](https://tailwindcss.com/docs/installation/using-vite)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)

Follow instructions for HeroUI v2.8 with TailwindCSS v4:
* [**Adding HeroUI after creating a React.js application via Vite**](https://stackoverflow.com/a/79474867/15167500)
* [Get started HeroUI with Tailwind v4](https://www.heroui.com/docs/guide/tailwind-v4)

```none
npm uninstall @tailwindcss/postcss postcss postcss-import autoprefixer
npm install tailwindcss @tailwindcss/vite
npm install @heroui/react@latest
```

**./vite.config.ts**
```js
// New Vite plugin for TailwindCSS:
// https://tailwindcss.com/docs/upgrade-guide#using-vite

import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // import here

export default {
  plugins: [
    tailwindcss(), // use here
    react(),
    electron({
      main: {
        entry: 'electron/main.ts',
      },
      preload: {
        input: path.join(__dirname, 'electron/preload.ts'),
      },
      renderer: process.env.NODE_ENV === 'test'
        ? undefined
        : {},
    }),
  ],
}
```

The `@tailwind` directive has been removed.
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

**./src/renderer/index.css**
```css
/* For TailwindCSS v4 instead of @tailwind */
/* https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives */
@import "tailwindcss";

/* For HeroUI v2.8 */
/* Use this instead of plugins: [heroui()] */
/* https://www.heroui.com/docs/guide/tailwind-v4#without-tailwindconfigjs */
@plugin './hero.ts';

/* Note: You may need to change the path to fit your project structure */
@source '../../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}';
@custom-variant dark (&:is(.dark *));

/* Always use @layer when declare your reset CSS */
/* See more: https://stackoverflow.com/a/79441699/15167500 */
@layer base {
  body {
    background-color: lightgray;
  }
}
```

**./src/renderer/hero.ts**
```js
// hero.ts
import { heroui } from "@heroui/react";
// or import from theme package if you are using individual packages.
// import { heroui } from "@heroui/theme";
export default heroui();
```

The `tailwind.config.js` file has been removed.
* [Theme variables (configuration)](https://tailwindcss.com/docs/theme)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

**./src/renderer/index.css**
```css
/* Previous content here */
/* ... */

/* Use @custom-variant dark instead of dark: "class" */
/* https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually */
@custom-variant dark (&:where(.dark, .dark *));

/* CSS-first configuration instead of tailwind.config.js here */
@theme {
  /* Use @theme namespaces instead of theme.extend = { ... } */
  /* https://tailwindcss.com/docs/theme */
}
```

And the `content` property in the config file has been deprecated - instead, get to know automatic source detection:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

And boom, it works.
