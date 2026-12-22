# Stack Overflow Question 79581116

- Question ID: 79581116
- Title: Tailwind CSS Intellisense autocomplete does not work in React+Vite project
- URL: https://stackoverflow.com/questions/79581116/tailwind-css-intellisense-autocomplete-does-not-work-in-reactvite-project
- Question author: IgorArnaut
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Visual Studio Code Insider .v1.100.0-insider. Tailwind CSS Intellisense v0.14.15. Tailwind v3.4.17 installed via npm. Windows 11 64-bit.

Tailwind config:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Roboto", "sans-serif"],
      },
      gridTemplateColumns: {
        "70/30": "70% 28%",
      },
    },
  },
  plugins: [],
};
```

Steps to reproduce:
1. Run `npm create vite@latest`
2. Run `npm install -D tailwindcss@3 postcss autoprefixer`
3. Run `npx tailwindcss init -p`
4. Add to Tailwind CSS config
```JS
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```
5. Try entering a Tailwind class in `className` attribute in JSX files or in `class` in HTML files.

Tailwind CSS autocomplete does not work in React JSX files and HTML files.
