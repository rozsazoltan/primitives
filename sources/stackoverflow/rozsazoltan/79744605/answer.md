# Stack Overflow Question 79744605 — Answers

- Question ID: 79744605
- Question title: TailwindCSS v4 styles not showing after Vite/Astro build on Vercel deploy
- Question URL: https://stackoverflow.com/questions/79744605/tailwindcss-v4-styles-not-showing-after-vite-astro-build-on-vercel-deploy
- Question author: cr33d
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79744606
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79744605/tailwindcss-v4-styles-not-showing-after-vite-astro-build-on-vercel-deploy/79744606#79744606
- Question author: cr33d

### Answer Markdown

### Handle build with Vite when using TailwindCSS v4

As [cr33d pointed out in them answer](https://stackoverflow.com/a/79744613/15167500), TailwindCSS handles the build process on its own, so there's no need for additional CSS-related settings in the `vite.build` object. In this case, you should remove the use of `vite.build.cssMinify`, so that TailwindCSS continues to generate the CSS instead of LightningCSS.

If you’re using Astro, change [**astro.config.js**](https://tailwindcss.com/docs/installation/framework-guides/astro)
```js
// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  vite: {
    css: {
      transformer: "lightningcss"
    },
    build: {
      // do not override TailwindCSS, a void using cssMinify
      // cssMinify: 'lightningcss'
    },
    plugins: [tailwindcss()]
  },
}
```

If you're using another Vite project, change [**vite.config.js**](https://tailwindcss.com/docs/installation/using-vite)
```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  css: {
    transformer: "lightningcss"
  },
  build: {
    // do not override TailwindCSS, a void using cssMinify
    // cssMinify: 'lightningcss'
  },
  plugins: [tailwindcss()]
}
```

**Note**: _Under the hood, TailwindCSS v4 already uses LightningCSS for the build, so that part remains unchanged in the background. This way, TailwindCSS can properly handle its own custom syntax._

### Configuration from TailwindCSS v4

From TailwindCSS v4, a new CSS-first configuration was introduced, so `tailwind.config.js` is no longer needed and can be deleted.

* [How to install TailwindCSS v4 with Astro](https://tailwindcss.com/docs/installation/framework-guides/astro)

So your new configuration looks something like this:
**global.css**

```css
@import "tailwindcss";

@source "./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}";

@theme {
  /* ... */
}
```

The `@config` was created so that anyone migrating from v3 to v4 would have the option to get their app running quickly with minimal changes, but many breaking changes have occurred in the meantime, which you should review:

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide)
* [Theme variables (configuration)](https://tailwindcss.com/docs/theme)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

Other related:

* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
