# Stack Overflow Question 79616396 — Answers

- Question ID: 79616396
- Question title: How do I add Geist from the npm package to TailwindCSS 4?
- Question URL: https://stackoverflow.com/questions/79616396/how-do-i-add-geist-from-the-npm-package-to-tailwindcss-4
- Question author: SidKumarSingh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79616402
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79616396/how-do-i-add-geist-from-the-npm-package-to-tailwindcss-4/79616402#79616402
- Question author: SidKumarSingh

### Answer Markdown

### Geist Font

> #### Install via NPM (Recommended)
> 
> Best for Next.js projects. Includes full glyph set and `font-feature-settings` support.
> 
> ```none
> npm i geist
> ```
> 
> Get the latest [Node.js and npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).
> 
> #### Use with Next.js
> ```js
> import { GeistSans } from 'geist/font/sans';
> import { GeistMono } from 'geist/font/mono';
> ```
> 
> Include this code in `app/layout.js`. View the [README](https://www.npmjs.com/package/geist?activeTab=readme) for full instructions.
> <hr>
>
> Source: [Vercel: Geist Font](https://vercel.com/font)

So, the Geist Font should not be added to TailwindCSS itself; whether you're using v3 or v4; but instead, the appropriate variables should be added to the `<html>` tag's classes in your main/layout file. This allows you to later use the font in your CSS via variable names, just as you've done.

```js
import { GeistSans } from 'geist/font/sans'

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en" className={`${GeistSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
```

In your case:

**./src/main.tsx**
```js
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GeistSans } from 'geist/font/sans'
import './index.css'
import App from './App.tsx'

// Add the font variable to the <html> tag
document.documentElement.classList.add(GeistSans.variable)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

### New CSS-first configuration from v4

Starting from TailwindCSS v4, the `tailwind.config.js` file is no longer used; instead, a CSS-first configuration has been introduced. Here's how you should rewrite the contents of your v3 config file for v4:

* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [Adding Custom Styles: Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs

**./src/index.css**
```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --font-sans: var(--font-geist-sans);
}

@layer base {
  html {
    @apply font-sans;
  }
}
```

### How to can use legacy JavaScript-based configuration

If you still prefer to stick with the legacy JavaScript-based configuration, you can do it like this:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

**./src/index.css**
```css
@import "tailwindcss";

@config "./../tailwind.config.js";

@custom-variant dark (&:where(.dark, .dark *));
```

**./tailwind.config.js**
```js
export default {
  // Starting from v4, special dark: variants must be declared using @custom-variant
  // darkMode: 'class',

  // Starting from v4, this parameter no longer exists. Instead, you must use the @source CSS directive, but only if something isn't automatically detected by v4 due to an exclusion
  // content: [
  //   './index.html',
  //   './src/**/*.{js,ts,jsx,tsx}',
  //   './components/**/*.{js,ts,jsx,tsx}',
  // ],

  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...defaultTheme.fontFamily.sans],
      },
    }
  },
};
```

### Dark Mode

As I mentioned, starting from v4, you should no longer define the `dark:` variant in `tailwind.config.js` if you want to customize it using a class. Instead, you need to declare a variant.

> If you want your dark theme to be driven by a CSS selector instead of the `prefers-color-scheme` media query, override the `dark` variant to use your custom selector.

* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

### Automatic Source Detection

As I mentioned, starting from v4, the `content` property has been removed from the config file, so you can no longer use it. Instead, you must use the `@source` CSS directive - even alongside the config file. However, from v4 onwards, an automatic source detection feature has been integrated, which automatically scans and analyzes all source files except those listed in the `.gitignore` and the `node_modules` folder. For example, if you want to make a package detectable, the `@source` directive can be useful, as it allows you to supplement the automation with the package's file path. You can learn more about this in other more relevant questions:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
