# Stack Overflow Question 79500268 — Answers

- Question ID: 79500268
- Question title: How to use create React app with TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79500268/how-to-use-create-react-app-with-tailwindcss-v4
- Question author: Mafitsi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79500392
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79500268/how-to-use-create-react-app-with-tailwindcss-v4/79500392#79500392
- Question author: Mafitsi

### Answer Markdown

Short answer: Don't use `create-react-app`, as it is outdated. Alternatives: Next.js or Vite.

### Deprecated Create React App

> #### Deprecated
>
> Create React App was one of the key tools for getting a React project up-and-running in 2017-2021, it is now in long-term stasis and we recommend that you migrate to one of React frameworks documented on [Start a New React Project](https://react.dev/learn/start-a-new-react-project).
>
> If you are following a tutorial to learn React, there is still value in continuing your tutorial, but we do not recommend starting production apps based on Create React App.
> <hr>
> 
> Source: [`facebook/create-react-app`](https://github.com/facebook/create-react-app/blob/main/README.md)

### Use Next.js instead of Create React App

Follow this: [Creating a React App with Next.js App Router (react.dev)](https://react.dev/learn/start-a-new-react-project) - React Docs

```none
npx create-next-app@latest
```

After that follow TailwindCSS guide for Next.js:
* [Install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

Then you can easily integrate TailwindCSS to `postcss.config.mjs` using the `@tailwindcss/postcss` plugin released from v4 like this:
```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
export default config;
```

And import TailwindCSS to main `global.css`:
```css
@import "tailwindcss";
```

### Alternative: Use Vite for React Project

Can use Vite with a simple installation step:
* [Get started with `create-vite`](https://vite.dev/guide/#scaffolding-your-first-vite-project) - Vite Docs

```none
npm create vite@latest
```

Choose whether you need a React template, and whether you want a TypeScript or JavaScript-based starting point.

Then you can easily integrate TailwindCSS (even without postcss) using the `@tailwindcss/vite` plugin released from v4 like this:
* [Get started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs

```none
npm install tailwindcss @tailwindcss/vite
```

Add the Vite plugin to `vite.config.ts`:
```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
  ],
})
```

And import TailwindCSS to main `app.css`:
```css
@import "tailwindcss";
```
