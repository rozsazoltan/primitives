# Stack Overflow Question 77741027 — Answers

- Question ID: 77741027
- Question title: How to use TailwindCSS with Vite? (not react or something just vanilla JS)
- Question URL: https://stackoverflow.com/questions/77741027/how-to-use-tailwindcss-with-vite-not-react-or-something-just-vanilla-js
- Question author: Gurur Kısaoğlu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79880489
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77741027/how-to-use-tailwindcss-with-vite-not-react-or-something-just-vanilla-js/79880489#79880489
- Question author: Gurur Kısaoğlu

### Answer Markdown

### TailwindCSS v4 - Understanding the changes compared to v3

With the release of Tailwind CSS v4, several breaking changes occurred:

> There is no longer a need for `tailwind.config.js`. Consequently, running `npx tailwindcss init` during installation - which used to create this file - is no longer necessary. Instead, only CSS-first configuration should be used.
> 
> There is no longer a need for the `@tailwind directive;` instead, a single central import must be known and used.
> 
> With the new CSS-based configuration, many things have changed. It's now possible to declare functional utilities, manage namespaces, introduce new variants, or override existing ones.

Due to these breaking changes, the following update is straightforward to follow, and introducing multiple packages also makes sense.

> Since the `init` process is no longer needed, there's no reason to include the Tailwind CLI in the main package by default. For this reason, the original package has been split into three parts:
> * [`tailwindcss`](https://npmjs.com/package/tailwindcss) - contains only the interpreter required for CSS imports
> * [`@tailwindcss/cli`](https://npmjs.com/package/@tailwindcss/cli) - provides the Tailwind CLI without the init process
> * [`@tailwindcss/postcss`](https://npmjs.com/package/@tailwindcss/postcss) - provides the PostCSS plugin
>
> Therefore, using Tailwind CSS in any way requires installing `tailwindcss` itself plus at least one of the other plugins.
> 
> Since Tailwind CSS relies on Lightning CSS under the hood, it makes sense to drop PostCSS wherever possible. For this reason, another plugin has been released:
> * [`@tailwindcss/vite`](https://npmjs.com/package/@tailwindcss/vite) - provides a Vite plugin that allows using Tailwind CSS without PostCSS

### TailwindCSS v4 via Vite - Installation steps in light of the changes

> Although Vite supports PostCSS, Tailwind no longer really needs it and relies on Lightning CSS instead, so using the Vite plugin reduces the project overhead.

```none
npm install tailwindcss @tailwindcss/vite
```

**vite.config.ts**
```js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
});
```

References:
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [TailwindCSS v4: Upgrade guide by rozsazoltan](https://rozsazoltan.vercel.app/docs/tailwindcss/upgrade-guide)
* [TailwindCSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)

### Vite 8 compatibility

I don't want to duplicate the installation steps, as they will change after the stable release of Vite 8. Therefore, I recommend [following the reference below](https://stackoverflow.com/q/79879525/15167500) in the Vite 8 beta until the full installation steps are updated.

> Rolldown-Vite (expected to become the default from Vite 8) replaces the previous Vite engine. It relies on Rust instead of JS; and **Lightning CSS** (Rust based) instead of **esbuild** (JS based).
> 
> However, Rolldown-Vite applies Lightning CSS to the CSS output even during development. Clear, correct support between Tailwind CSS v4 and Rolldown does not yet exist. It is necessary for the Vite Lightning CSS configuration to be aware of the Lightning CSS settings preferred by Tailwind CSS; otherwise, it may produce incorrect or unexpected results.

**vite.config.ts**
```js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  build: {
    cssMinify: 'esbuild', // default: 'lightningcss'
  },
  plugins: [
    tailwindcss(),
  ],
});
```

References:
* [Installing the TailwindCSS Vite plugin with Vite 8 - peer vite@"^5.2.0 || ^6 || ^7" from @tailwindcss/vite@4.1](https://stackoverflow.com/q/79879525/15167500)
* [`tailwindlabs/tailwindcss` discussion #19624](https://github.com/tailwindlabs/tailwindcss/discussions/19624)
* https://vite.dev/guide/features#lightning-css
* [OKLCH colors are converted to LAB colors when I start using Rolldown-Vite instead of Vite](https://stackoverflow.com/q/79829663/15167500)
