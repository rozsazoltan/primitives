# Stack Overflow Question 79459116 — Answers

- Question ID: 79459116
- Question title: Error in Tailwind CSS Implementation inside React App
- Question URL: https://stackoverflow.com/questions/79459116/error-in-tailwind-css-implementation-inside-react-app
- Question author: Sayuj Raghavan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79459269
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79459116/error-in-tailwind-css-implementation-inside-react-app/79459269#79459269
- Question author: Sayuj Raghavan

### Answer Markdown

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

### TailwindCSS v4

To install TailwindCSS v4, please refer to the updated installation and upgrade guides. 

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs

Some related question for v4 upgrade. There are some references related to specific packages beyond the v4 update, but they all provide excellent explanations of the v4 changes. Reading through them will give you a more comprehensive understanding of the updates and the new v4 operating principles.

* v4 features a completely new, faster Rust-based engine with the LightningCSS processor. Due to the use of LightningCSS, support for other preprocessors has been discontinued, and TailwindCSS now aims to fulfill their roles independently.

    * [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
    * [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500)

* From v4 onwards, `tailwind.config.js` is no longer required. The new CSS-first configuration can be used with the new CSS directives. However, if needed, the `@config` directive can be used to specify a JS-based configuration.

    * [v4 is backwards compatible with v3 - Using `tailwind.config.js` by `@config` directive](https://stackoverflow.com/a/79393666/15167500)

* The command to run is now no longer `npx tailwindcss` but `npx @tailwindcss/cli`.

    * [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500)

* The `@tailwind` directives have been deprecated and replaced with `@import "tailwindcss"`.

    * [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)

* From v4 onwards, source declaration is no longer required, as automatic source detection handles this automatically, ignoring only the paths listed in `.gitignore`.

    * [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)

> PostCSS plugin and CLI are separate packages — the main `tailwindcss` package doesn't include these anymore since not everyone needs them, instead they should be installed separately using `@tailwindcss/postcss` and `@tailwindcss/cli`.
> <hr>
> 
> Source: [Open-sourcing our progress on Tailwind CSS v4.0 - Whats changed](https://tailwindcss.com/blog/tailwindcss-v4-alpha#whats-changed)

 * [How to use TailwindCSS v4 & Vite without PostCSS](https://stackoverflow.com/a/79430130/15167500)
 * [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500)

### TailwindCSS v4 & Vite without PostCSS (recommended)

Since you're using Vite, you don't need PostCSS. TailwindCSS v4 provides a separate plugin for both Vite ([`@tailwindcss/vite`](https://www.npmjs.com/package/@tailwindcss/vite)) and PostCSS ([`@tailwindcss/postcss`](https://www.npmjs.com/package/@tailwindcss/postcss)).

To inject TailwindCSS into Vite, you only need to install the following packages:
```none
npm install tailwindcss @tailwindcss/vite
```

Then, modify the `vite.config.js` file as follows:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' /* instead of @tailwindcss/postcss */

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
})
```

After that, you just need to insert the import into your CSS file:
```css
@import "tailwindcss";
```

* [Get Started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
