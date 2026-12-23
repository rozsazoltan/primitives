# Stack Overflow Question 79742981 — Answers

- Question ID: 79742981
- Question title: Tailwind CSS and DaisyUI UI bug in Production
- Question URL: https://stackoverflow.com/questions/79742981/tailwind-css-and-daisyui-ui-bug-in-production
- Question author: yoenuts
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743184
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79742981/tailwind-css-and-daisyui-ui-bug-in-production/79743184#79743184
- Question author: yoenuts

### Answer Markdown

You said you followed the DaisyUI v5 installation guide for Next.js, but that requires TailwindCSS v4. For TailwindCSS v3, use the DaisyUI v4 release.

The version numbers are linked because completely different integration is required for TailwindCSS v3 compared to v4. That's why DaisyUI provided a new stable release to signal the major breaking change.

Incorrect installation can result in improperly generated CSS.

### TailwindCSS v3 (& DaisyUI v4)

* [Install TailwindCSS v3 with Next.js](https://v3.tailwindcss.com/docs/guides/nextjs)
* [Use DaisyUI v4 for TailwindCSS v3](https://v4.daisyui.com/docs/install/)

**Note**: The guide is incorrect; you need `daisyui@4` instead of `daisyui@latest`.

```none
npm uninstall @tailwindcss/postcss
npm install tailwindcss@3 daisyui@4 postcss autoprefixer

# It also creates the tailwind.config.js and postcss.config.js files
npx tailwindcss init -p
```

**tailwind.config.js**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
  ],
}
```

**globals.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### TailwindCSS v4 (& DaisyUI v5)

* [Install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
* [Use DaisyUI v5 for TailwindCSS v4 (Guide with Next.js)](https://daisyui.com/docs/install/nextjs/?lang=en)

```none
npm uninstall autoprefixer
npm install tailwindcss @tailwindcss/postcss postcss daisyui@latest
```

From v4 onward, there's no need to run the `init` command, and the `tailwind.config.js` file can also be removed.

If it exists, delete the `postcss.config.js` file and create a new `postcss.config.mjs` file with the following content:

**postcss.config.mjs**
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

**globals.css**
```css
@import "tailwindcss";
@plugin "daisyui";
```
