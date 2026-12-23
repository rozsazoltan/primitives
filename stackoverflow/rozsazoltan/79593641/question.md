# Stack Overflow Question 79593641

- Question ID: 79593641
- Title: Tailwind CSS custom colors and standard colors not working in Next.js 15 project
- URL: https://stackoverflow.com/questions/79593641/tailwind-css-custom-colors-and-standard-colors-not-working-in-next-js-15-project
- Question author: ryuma
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Tailwind CSS custom colors and standard colors not working in Next.js 15 project. I'm working on a Next.js 15 project with Tailwind CSS v4, and I'm having issues getting any Tailwind background colors to work - both custom colors and standard ones like `bg-red-500`.

### What I've tried

I've defined a custom color in my globals.css:
```css
@theme {
  --colors-suki-light: #f6fdff;
}
```

And I'm trying to use it in my component:
```js
export default function Home() {
  return <div className="bg-suki-light">aaaaaaaaaaaaaa</div>;
}
```

But the background color isn't being applied. Standard Tailwind colors like `bg-red-500` aren't working either.

### My setup

**tailwind.config.ts:**
```js
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./app/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  plugins: [],
};
export default config;
```

**globals.css:**
```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

@theme {
  --colors-suki-light: #f6fdff;
}
```

**package.json dependencies:**
```json
"dependencies": {
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "next": "15.3.1"
},
"devDependencies": {
  "typescript": "^5",
  "@types/node": "^20",
  "@types/react": "^19",
  "@types/react-dom": "^19",
  "@tailwindcss/postcss": "^4",
  "tailwindcss": "^4",
  "eslint": "^9",
  "eslint-config-next": "15.3.1",
  "@eslint/eslintrc": "^3"
}
```
