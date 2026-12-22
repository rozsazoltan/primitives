# Stack Overflow Question 79745571 — Answers

- Question ID: 79745571
- Question title: How to package a standalone Tailwind v4 component (with tsup) without conflicting with host app styles?
- Question URL: https://stackoverflow.com/questions/79745571/how-to-package-a-standalone-tailwind-v4-component-with-tsup-without-conflictin
- Question author: Muhammad Sikandar Subhani
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79745662
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79745571/how-to-package-a-standalone-tailwind-v4-component-with-tsup-without-conflictin/79745662#79745662
- Question author: Muhammad Sikandar Subhani

### Answer Markdown

The import is correct, but it's not the only step (just as in v3, it wasn't enough to only have the config JS file). In v4, you have three plugins available:
* Vite plugin (new)
* PostCSS plugin (also existed in v3, but now separate)
* CLI method (also existed in v3, but now separate)

The import itself isn't responsible for generating the correct CSS; one of the three plugins handles that, not the import placed in `globals.css`.

From these three, decide which fits your project best.

### Next.js with PostCSS plugin (recommended)

Since this is a Next.js project, which supports PostCSS loading, the most straightforward choice is the PostCSS plugin. To use it, you need to do the following:
* [How to install Tailwind CSS v4 with Next.js by PostCSS plugin](https://tailwindcss.com/docs/installation/framework-guides)

```none
npm uninstall autoprefixer postcss-import
npm install tailwindcss @tailwindcss/postcss postcss
```

**./postcss.config.mjs** (important: use `mjs` instead of `js` or `json`)
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

**./app/globals.css**
```css
@import "tailwindcss";
```

And with this last step (`globals.css`), you're almost done, but your PostCSS configuration is still missing. Once you add it, everything will work.

### Standalone with TailwindCSS v4

I only recommend this approach if you absolutely don't want to work with Node.js, although that sounds a bit odd for a Next.js project.

If you don't want to use the PostCSS plugin, you can use the CLI. The CLI depends on Node.js, but there is always an executable version available for Windows, macOS, and Linux. I wrote a guide on how to install and use it here:
* [How to use executable TailwindCSS v4 standalone (on Windows, Linux or macOS)](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/standalone)

Since it's difficult to explain installation for all three systems in detail, all I can say is: download the version that fits your system from the current release and use it with the CLI flags (the linked guide provides system-specific instructions).
* [TailwindCSS latest release: list of executables](https://github.com/tailwindlabs/tailwindcss/releases/latest)

### Get started with TailwindCSS v4 configuration

You can read more about moving the plugins into a new package here:
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide)

Other fundamentals about v4 are covered in these posts:
* [Theme variables (configuration)](https://tailwindcss.com/docs/theme)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

And related for new CSS-first configuration:
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
