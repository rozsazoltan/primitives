# Stack Overflow Question 79480630 — Answers

- Question ID: 79480630
- Question title: How do I properly integrate Tailwind CSS with PostCSS in a Vite + React project?
- Question URL: https://stackoverflow.com/questions/79480630/how-do-i-properly-integrate-tailwind-css-with-postcss-in-a-vite-react-project
- Question author: Daniel Giathi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79480663
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79480630/how-do-i-properly-integrate-tailwind-css-with-postcss-in-a-vite-react-project/79480663#79480663
- Question author: Daniel Giathi

### Answer Markdown

From January, running `npm install tailwindcss` will install the new v4 version instead of v3.

The specific issue you're facing is caused by the fact that starting from v4, the Vite, PostCSS, and CLI modules have been split into 3 separate packages. A warning message has been placed in the runtime environment for developers migrating from v3, in case they accidentally overlook this breaking change.

### TailwindCSS v3

If you want to use the v3 version, follow the updated v3 documentation and run the:
```none
npm install tailwindcss@3
```

* [Get started with Tailwind CSS](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### TailwindCSS v4

If you're interested in the new v4 version, check out the breaking changes, which I summarized here earlier:

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Cannot build frontend using TailwindCSS with PostCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

Here, specifically talking about the relationships between Vite, React, and TailwindCSS v4:
* [Error in Tailwind CSS Implementation inside React App](https://stackoverflow.com/a/79459269/15167500) - StackOverflow

But any response related to v4 could be great for understanding the breaking changes in v4, after which you'll be able to easily install the new release.

> ### TailwindCSS v4 & Vite without PostCSS (recommended)
> 
> Since you're using Vite, you don't need PostCSS. TailwindCSS v4 provides a separate plugin for both Vite ([`@tailwindcss/vite`](https://www.npmjs.com/package/@tailwindcss/vite)) and PostCSS ([`@tailwindcss/postcss`](https://www.npmjs.com/package/@tailwindcss/postcss)).
> 
> To inject TailwindCSS into Vite, you only need to install the > following packages:
> ```none
> npm install tailwindcss @tailwindcss/vite
> ```
> 
> Then, modify the `vite.config.js` file as follows:
> ```js
> import { defineConfig } from 'vite'
> import react from '@vitejs/plugin-react'
> import tailwindcss from '@tailwindcss/vite' /* instead of @tailwindcss/postcss */
> 
> // https://vite.dev/config/
> export default defineConfig({
>   plugins: [
>     tailwindcss(),
>     react(),
>   ],
> })
> ```
> 
> After that, you just need to insert the import into your CSS file:
> ```css
> @import "tailwindcss";
> ```
> 
> * [Get Started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
