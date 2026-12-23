# Stack Overflow Question 79577507

- Question ID: 79577507
- Title: Tailwind 4 Utilities Failing ("Cannot apply unknown utility class") in Next.js 15 (Pages Router) Build
- URL: https://stackoverflow.com/questions/79577507/tailwind-4-utilities-failing-cannot-apply-unknown-utility-class-in-next-js-1
- Question author: Amritanshu SINGH
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm setting up a new project using Next.js (v15.3.0 - Pages Router) and Tailwind CSS (v4.1.4) and I've hit a persistent build issue where Tailwind utility classes are not being recognized.

**The Core Problem:**

The Next.js development server (`next dev`) fails to compile, throwing errors like:

```
Error: Cannot apply unknown utility class: bg-gray-50
```

Initially, this happened for default Tailwind classes (`bg-gray-50`) used with `@apply` in my `globals.css`. After trying different configurations in `globals.css` (like using `@import "tailwindcss/preflight"; @reference "tailwindcss/theme.css";`), the error shifted to my *custom* theme colors:

```
Error: Cannot apply unknown utility class: text-primary-600
```

When trying to use the `theme()` function directly in `@layer base`, I get:

```
Error: Could not resolve value for theme function: theme(colors.gray.50).
```

Essentially, it seems the PostCSS/Tailwind build process isn't recognizing or applying *any* Tailwind utility classes correctly within the CSS build pipeline.

**Relevant Versions:**

*   **Next.js:** 15.3.0 (Using Pages Router)
*   **Tailwind CSS:** 4.1.4
*   **`@tailwindcss/postcss`:** 4.1.4
*   **Node.js:** v20.x

**Configuration Files:**

**`tailwind.config.js` (Simplified attempt):**
```javascript
const defaultTheme = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: { // No 'extend'
    fontFamily: {
      sans: ['Inter', ...defaultTheme.fontFamily.sans],
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      black: colors.black,
      white: colors.white,
      gray: colors.gray, // Explicitly included
      red: colors.red,
      green: colors.green,
      primary: { // My custom color
        DEFAULT: '#2563EB',
        // ... other shades 50-950
        600: '#2563EB',
        700: '#1D4ED8',
      },
      secondary: { /* ... custom secondary color ... */ },
    },
     ringOffsetColor: {
        DEFAULT: '#ffffff',
     },
  },
  plugins: [],
};
```

**`postcss.config.js`:**
```javascript
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {}, // Using the v4 specific plugin
    autoprefixer: {},
  },
};
```

**`src/styles/globals.css` (Latest attempt):**
```css
/* src/styles/globals.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@import "tailwindcss/preflight";
@tailwind theme;
@tailwind utilities;

@layer base {
    html {
        font-family: 'Inter', sans-serif;
        scroll-behavior: smooth;
    }

    body {
        @apply bg-gray-50 text-gray-900 antialiased;
    }

    a {
        @apply text-primary-600 hover:text-primary-700 transition-colors duration-150;
    }
}
```

**Troubleshooting Steps Attempted (Without Success):**

*   **Complete Clean Installs:** Multiple times deleted `.next`, `node_modules`, `package-lock.json` and re-ran `npm install`.
*   **Verified Config Paths:** Checked `content` paths in `tailwind.config.js` and `baseUrl` in `tsconfig.json`.
*   **Simplified `tailwind.config.js`:** Tried removing `theme.extend`, defining colors directly under `theme`.
*   **Explicit Default Colors:** Explicitly added `gray: colors.gray`, `red: colors.red` etc. to the config.
*   **Different `globals.css` Directives:**
    *   Tried the standard v3 `@tailwind base; @tailwind components; @tailwind utilities;`.
    *   Tried `@import "tailwindcss/preflight"; @reference "tailwindcss/theme.css"; @tailwind utilities;` (this fixed default class errors but not custom ones when using `@apply`).
    *   Tried `@import "tailwindcss/preflight"; @tailwind theme; @tailwind utilities;` (current).
*   **`@apply` vs. `theme()`:** Tried using each of these methods within `@layer base` in `globals.css`. `@apply` failed first, then `theme()` too.
*   **`postcss.config.js` Variations:** Tried using `tailwindcss: {}` instead of `@tailwindcss/postcss: {}`.

Despite these steps, the build consistently fails, unable to recognize or process Tailwind utility classes referenced in CSS (especially within `globals.css`). Standard utility classes used directly on JSX elements (e.g., `<div className="p-4 bg-primary-500">`) *also* fail to apply styles correctly because the underlying CSS isn't generated properly.

Has anyone encountered similar issues with this specific stack (Next.js 15 / Tailwind 4 / Pages Router)? What could be causing this fundamental breakdown in Tailwind's processing within the Next.js build? Any configuration nuances I might be missing?

Thanks in advance for any insights!
