# Stack Overflow Question 79616620

- Question ID: 79616620
- Title: Why @tailwind utilities; stopped working all of sudden?
- URL: https://stackoverflow.com/questions/79616620/why-tailwind-utilities-stopped-working-all-of-sudden
- Question author: Rox
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

**Environment:**
- Next.js 15 (App Router)  
- Tailwind CSS 3.4.10  
- PostCSS 8  
- Sass 1.87.0  
- pnpm  
- HeroUI v2.7.8 (using `@heroui/react`)

**What I’m seeing:**
When I run `pnpm dev`, I get:

```
Parsing css source code failed
./src/styles/globals.scss.css (22:3)
p:not(:first-of-type) {
@apply mt-3;
^
```

Notice it’s trying to parse `globals.scss` as `globals.scss.css`, then choking on the `@apply` semicolon.

---

**globals.scss**  
```scss
@tailwind base;
@tailwind components;
@tailwind utilities;

@import "boxicons/css/boxicons.min.css";

.wrapper {
  @apply max-w-5xl mx-auto p-5;
}

p:not(:first-of-type) {
  @apply mt-3;   // ← error here
}
```

**postcss.config.js**
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

**tailwind.config.js**
```js
const { heroui } = require('@heroui/react');

module.exports = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}'
  ],
  theme: { extend: {} },
  darkMode: 'class',
  plugins: [heroui()],
};
```



- Confirmed there is no globals.scss.css file in my repo.
- Cleared caches (.next, node_modules, lockfile) and reinstalled.
- Downgraded Tailwind from 3.4.11 → 3.4.10.
- Installed/configured postcss-scss (with syntax: 'postcss-scss').
- Moved the @tailwind utilities; line into a plain .css import.
- Verified my imports exactly match import '@styles/globals.scss';
- Confirmed I haven’t changed any config—everything follows HeroUI and Tailwind docs.
- None of this stops the parser from treating my SCSS as plain CSS, so @apply always errors out.
