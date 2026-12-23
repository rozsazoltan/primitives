# Stack Overflow Question 79459116

- Question ID: 79459116
- Title: Error in Tailwind CSS Implementation inside React App
- URL: https://stackoverflow.com/questions/79459116/error-in-tailwind-css-implementation-inside-react-app
- Question author: Sayuj Raghavan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I installed the react app using npm's vite@latest command 
```none
npm create vite@latest my-portfolio -- --template react
```

Then I installed the tailwind css using below command inside `my-portfolio/` directory
```none
npm install -D tailwindcss postcss autoprefixer
```

Since `npx tailwindcss init -p` doesn’t work as my React v19, I manually created these files:

**tailwind.config.js**
```js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

**postcss.config.js**
```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

Also added CSS lines in `src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

After I run the `npm run dev` command I get this below error 

> [plugin:vite:css] [postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install `@tailwindcss/postcss` and update your PostCSS configuration.

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/61k9HDBM.png
