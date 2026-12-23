# Stack Overflow Question 79503340

- Question ID: 79503340
- Title: how to install tailwindcss in monorepo like turborepo
- URL: https://stackoverflow.com/questions/79503340/how-to-install-tailwindcss-in-monorepo-like-turborepo
- Question author: Dksinha
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown



// Note: I'm not looking for solution. I'm just here to tell you how i solve this issue
------------------------------------------------------------------------

`npx create-turbo@latest`  //create monorepo project

```
cd apps/web  //should be present in you app directory
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

```
problem is unable to create tailwind.config.json

if you able to create "tailwind.config.json" file then you use tailwindcss happily using through import
```
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

To install tailwind in monorepo use the following steps :-

1. first go to apps/web and in package.json add the following manually:-

```
"devDependencies": {
"tailwindcss": "^3.0.0",
"postcss": "^8.0.0",
"autoprefixer": "^10.0.0"
}
```

then run:-
```
npm install
```

after this following commands won't give any error..
```
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```
