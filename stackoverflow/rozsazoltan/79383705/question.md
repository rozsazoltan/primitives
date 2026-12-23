# Stack Overflow Question 79383705

- Question ID: 79383705
- Title: Cannot build frontend using Vite, TailwindCSS with PostCSS
- URL: https://stackoverflow.com/questions/79383705/cannot-build-frontend-using-vite-tailwindcss-with-postcss
- Question author: amos murmu
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

> 10:04:32 PM [vite] Internal server error: [postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install @tailwindcss/postcss > and update your PostCSS configuration.
>   Plugin: vite:css
>   File: ...

> 10:04:32 PM [vite] Internal server error: [postcss] Missing > "./components" specifier in "tailwindcss" package
>   Plugin: vite:css
>   File: ...

I developed my chat app so I wanted everything updated so I removed `node_modules` then `npm install` and `build` then the above error keeps coming. It has to be something related to dependencies because it was working before I remove `node_modules`.

```
npm cache clean --force

npm install -D tailwindcss autoprefixer postcss
```

I uninstalled them and did the above commands but it keeps giving me above error. What is the relation of PostCSS to TailwindCSS why are both dependent on each other?

```
npx tailwindcss init
```

also it says 

> npm error could not determine executable to run
> npm error A complete log of this run can be found in: /home/amosmurmu/.npm/_logs/2025-01-23T15_39_50_870Z-debug-0.log

I also tried to change Node.js version using NVM but it gives structured clone error so its not Node.js or NPX or NPM.
