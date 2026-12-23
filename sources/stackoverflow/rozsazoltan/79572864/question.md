# Stack Overflow Question 79572864

- Question ID: 79572864
- Title: How to config Hero UI with TailwindCSS v4
- URL: https://stackoverflow.com/questions/79572864/how-to-config-hero-ui-with-tailwindcss-v4
- Question author: Gazi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Here are the details:

* Next.js v15.x
* TailwindCSS v4.x
* Hero UI: latest

Tailwind classes work but Hero UI not showing styling at all.

**package.json**
```json
{
  "dependencies": {
    "@heroui/react": "^2.7.6",
    "axios": "^1.8.4",
    "framer-motion": "^12.6.5",
    "next": "15.3.0",
    "next-auth": "^4.24.11",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4.1.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "autoprefixer": "^10.4.21",
    "eslint": "^9",
    "eslint-config-next": "15.3.0",
    "postcss": "^8.5.3",
    "tailwindcss": "^4.1.3",
    "typescript": "^5"
  }
}
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

**globals.css**
```css
@import 'tailwindcss';
@source '../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}';

@custom-variant dark (&:is(.dark *));
```

How can I solve this?
