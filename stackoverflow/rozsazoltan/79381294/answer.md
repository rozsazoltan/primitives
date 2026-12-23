# Stack Overflow Question 79381294 — Answers

- Question ID: 79381294
- Question title: Daisy UI and TailwindCSS configuration error
- Question URL: https://stackoverflow.com/questions/79381294/daisy-ui-and-tailwindcss-configuration-error
- Question author: Rinkal
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79382011
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79381294/daisy-ui-and-tailwindcss-configuration-error/79382011#79382011
- Question author: Rinkal

### Answer Markdown

## Updated (2025-03-01)

With the release of DaisyUI v5, the documentation has been updated and now includes the necessary installation steps for TailwindCSS v4.

> How to install daisyUI as a Tailwind CSS plugin?
> 
> You need Node.js and Tailwind CSS installed.
> 1. Install daisyUI as a Node package:
>     ```none
>     npm i -D daisyui@latest
>     ```
>
> 2. Add daisyUI to app.css:
>     ```css
>     @import "tailwindcss";
>     @plugin "daisyui";
>     ```

* [Install daisyUI as a Tailwind plugin](https://v5.daisyui.com/docs/install/)

## Original (2025-01-23)

> **Daisy UI is not a Vite plugin** and thus, should not be in the `vite.config.js`. Rather, it is a Tailwind plugin and thus should be included with @plugin (when Daisy UI is compatible with v4).
>
> Source: [Wongjn's comment](https://stackoverflow.com/q/79381294/15167500#comment139990327_79381294)

### TailwindCSS v4 (Daisy UI stable not supported yet; only Beta avaliable)

* **IMPORTANT**: Daisy UI does not yet support TailwindCSS v4, as it is a very recent stable release. Once TailwindCSS v4 support becomes available, you will be able to use it as follows.
* If you still want to try Daisy UI with TailwindCSS v4, you'll need to install its **Beta** release, as [@Rinkal pointed out](https://stackoverflow.com/a/79383448/15167500).
* [TailwindCSS v4 installation guide with Vite](https://tailwindcss.com/docs/guides/vite)
* [Daisy UI v5 Beta installation guide](https://v5.daisyui.com/docs/v5-beta)

```
npm install -D tailwindcss @tailwindcss/vite daisyui@beta
```

Use the [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) to load a legacy JavaScript-based plugin. Add it to your own CSS file:
```css
@import "tailwindcss";
@plugin "daisyui"; /* added Daisy UI TailwindCSS plugin */
```

In the meantime, use it with TailwindCSS v3 by following the instructions below:

### TailwindCSS v3 (supported)

* [TailwindCSS v3 installation guide with Vite](https://v3.tailwindcss.com/docs/guides/vite)

```
npm install -D tailwindcss@3 daisyui@4
```

* [Official Reproduction with `tailwind.config.js`](https://stackblitz.com/edit/daisyui-vite?file=tailwind.config.js)

**tailwind.config.js**
```js
module.exports = {
  content: [
    './src/**/*.{vue,js,ts}',
  ],
  plugins: [
    require('daisyui'), // added Daisy UI TailwindCSS plugin
  ],
};
```

or in an ES6 compatible version:
```js
import daisyui from 'daisyui';

export default {
  content: [
    './src/**/*.{vue,js,ts}',
  ],
  plugins: [
    daisyui, // added Daisy UI TailwindCSS plugin
  ],
};
```

**vite.config.js**
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from 'tailwindcss' // use TailwindCSS v3 installation guide

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // You don't need to add Daisy UI here because it is not a Vite plugin.
  ],
})
```
