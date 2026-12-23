# Stack Overflow Question 79575054

- Question ID: 79575054
- Title: Custom @font-face Font Ignored by Tailwind CSS v4 with Vite and React
- URL: https://stackoverflow.com/questions/79575054/custom-font-face-font-ignored-by-tailwind-css-v4-with-vite-and-react
- Question author: Paul Martinez
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to use a custom font ([RetroGaming.ttf](cci:7://file:/frontend/public/fonts/RetroGaming.ttf:0:0-0:0)) in my React project using Vite and Tailwind CSS v4, but the font isn't applying. The `@font-face` rule seems ignored, and the generated Tailwind class doesn't include the custom font in its `font-family` property.

### Tech Stack

*   **Framework:** React (^19.0.0)
*   **Build Tool:** Vite (^6.2.0)
*   **Styling:** Tailwind CSS (^4.1.3)
*   **CSS Processing:** PostCSS (^8.5.3) with `autoprefixer` and `@tailwindcss/postcss`
*   **Font File:** [RetroGaming.ttf]

### Goal

Define `RetroGamingFont` via `@font-face` and apply it using a Tailwind utility class `font-custom-retro`.

### Problem

1.  The custom font doesn't render; elements use the fallback font.
2.  The production CSS bundle (`dist/assets/`) **lacks the `@font-face` rule**.
3.  The generated `.font-custom-retro` class only includes the fallback font (`sans-serif`), not `RetroGamingFont`.
4.  Browser dev tools show **no 404 error** for [/fonts/RetroGaming.ttf]
5.  The issue persists whether `@font-face` is in `src/index.css` or directly in `index.html`.

### Configuration

**`tailwind.config.js`**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'custom-retro': ['RetroGamingFont', 'sans-serif'], // Font definition with fallback
      },
    },
  },
  plugins: [],
}
```

**postcss.config.js**
```js
export default {
  plugins: {
    '@tailwindcss/postcss': {}, // Required for v4
    autoprefixer: {},
  },
}
```

**src/index.css** (Currently empty regarding `@font-face`)
```css
@import "tailwindcss"; /* Tailwind v4 import, placed first */
    
/* @font-face moved to index.html for testing */
```

**index.html** (Current state)
```html
<!-- Inside <head> -->
<style>
  @font-face {
    font-family: 'RetroGamingFont';
    src: url('/fonts/RetroGaming.ttf') format('truetype');
    font-weight: normal;
    font-style: normal;
  }
</style>
```

Usage in **CompatibilityForm.jsx**
```html
<h2 className="text-2xl font-custom-retro text-pink-400">...</h2>
<label className="font-custom-retro text-indigo-200">...</label>
```

### What I've Tried

Correct Tailwind v4 Setup:
* Using `@import "tailwindcss";` in `src/index.css`
* Using `@tailwindcss/postcss` plugin, no `@tailwindcss/vite` plugin.

`@font-face` Placement:
* Tried in `src/index.css` (after `@import`) and directly in `index.html` `<style>` tag. 

Neither worked.

File Path Verification:
* Confirmed `public/fonts/RetroGaming.ttf` exists and `/fonts/RetroGaming.ttf` path is correct for public assets.

Font Name:
* Simplified to `RetroGamingFont` (no spaces).

Dev Tools Inspection:
* Verified `.font-custom-retro` class is applied, but computed `font-family` uses the fallback.
* No network errors for the font file.

### Question

Why isn't Tailwind CSS v4 / PostCSS / Vite correctly processing or recognizing the `@font-face` rule, preventing the custom font from being included in the `font-family` definition of the utility class? Is there a specific configuration step for custom fonts with Tailwind v4 and Vite that I'm missing?
