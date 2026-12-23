# Stack Overflow Question 79736448 — Answers

- Question ID: 79736448
- Question title: Tailwind CSS not applying in Turborepo monorepo with shared tailwind-config package and UI component library and storybook
- Question URL: https://stackoverflow.com/questions/79736448/tailwind-css-not-applying-in-turborepo-monorepo-with-shared-tailwind-config-pack
- Question author: Alu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79736453
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79736448/tailwind-css-not-applying-in-turborepo-monorepo-with-shared-tailwind-config-pack/79736453#79736453
- Question author: Alu

### Answer Markdown

No AI will ever be as good as well-written, easy-to-digest documentation.

## TailwindCSS v4

From v4 onwards, there is no `tailwind.config.js` by default. This is why you don't see the shared configuration.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

From v4 onwards, in CSS-first configuration, it's recommended to declare the sources using `@source`, and - if absolutely necessary - the configuration files using the `@config` directive, strictly with a relative path.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500)

Something like this:

**apps/web/app/global.css**
```css
@import "tailwindcss"; /* instead of @tailwind directives */

/* Sources instead of content property */
@source "./../../../apps/**/*.{js,ts,jsx,tsx}";
@source "./../../../packages/**/*.{js,ts,jsx,tsx}";

/* Configurations - If possible, avoid it; */
/* Instead, migrate the external configuration into a CSS-first setup as well, and simply import the external CSS-first configuration into the current one using a standard CSS @import */
@config "./../../../path/to/@repo/tailwind-config/tailwind.config.js";

/* Another CSS-first configurations */
@theme {
  /* ... */
}
```

### Review

> Tried [...] running `tailwindcss -i ./src/styles.css -o ./dist/styles.css` inside `packages/ui`.

Why? You're using a PostCSS plugin. Why would you want to compile with the CLI? Starting from v4, partly because of things like this, the main TailwindCSS engine, the CLI module, and the PostCSS plugin were separated. They also released a new Vite plugin.

* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)

> **package.json**
> ```json
> {
>   "scripts": {
>       "build:css": "tailwindcss -i ./src/styles.css -o ./dist/styles.css",
>       "dev:css": "tailwindcss -i ./src/styles.css -o ./dist/styles.css --watch",
>     "build": "npm run build:css && tsc"
>   }
> }
> ```

For the reasons mentioned above, the presence of `build:css` and `dev:css` here also doesn't make sense.
You've installed the PostCSS plugin, so you need to integrate PostCSS into your system, and it can typically be run with the `npm run dev` or `npm run build` commands.

Otherwise, I don't see the point of using PostCSS. If you want to use the CLI, then the package to install is `@tailwindcss/cli` and the command to use is `npx`.

* [Install Tailwind CSS - Using Node.js](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/node)

Or when using the Standalone version, PostCSS is not needed either.

* [Install Tailwind CSS - Standalone](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/standalone)

## TailwindCSS v3

Or you can revert to TailwindCSS v3, where the JS-based configuration is still easily accessible.

```none
npm remove @tailwindcss/postcss
npm install tailwindcss@3
```

In v4, however, the goal is a full transition to CSS-first, so sooner or later the JS configuration is expected to be discontinued - similar to when the JIT engine was introduced in v2.
