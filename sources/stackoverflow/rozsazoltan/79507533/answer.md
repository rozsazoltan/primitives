# Stack Overflow Question 79507533 — Answers

- Question ID: 79507533
- Question title: React UI doesn't render with Tailwind v3?
- Question URL: https://stackoverflow.com/questions/79507533/react-ui-doesnt-render-with-tailwind-v3
- Question author: Lewis
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79507539
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79507533/react-ui-doesnt-render-with-tailwind-v3/79507539#79507539
- Question author: Lewis

### Answer Markdown

Make sure the required packages for v3 are installed. Running the `init` command is not necessary if you have already created the `postcss.config.js` and `tailwind.config.js` files. But running it again won't hurt; it will simply fill in any missing configurations.

```none
npm uninstall @tailwindcss/postcss
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

In the `global.css` file, you need to import TailwindCSS like this:

* [TailwindCSS v3 with Next.js](https://v3.tailwindcss.com/docs/guides/nextjs) - TailwindCSS v3 Docs

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: Arial, Helvetica, sans-serif;
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

@layer base {

}
```

And you need to extend your `tailwind.config.js` like this:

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
  plugins: [],
}
```

You don't need both `tailwind.config.js` and `tailwind.config.ts`, just one of them.

### Prevent the `@tailwind` directive from showing a warning

Install the official TailwindCSS extension in VSCode:
* [TailwindCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

After that, tell VSCode that you want to treat your `.css` files as TailwindCSS. You can do this in the settings under `files.associations` like this:

```json
{
  "files.associations": {
    "*.css": "tailwindcss",
    "*.scss": "tailwindcss",
  },
}
```

* [Recommended VSCode settings for TailwindCSS IntelliSense](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#recommended-vs-code-settings) - GitHub
