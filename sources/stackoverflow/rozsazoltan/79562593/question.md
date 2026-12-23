# Stack Overflow Question 79562593

- Question ID: 79562593
- Title: Electron-vite + React + Tailwindcss v4
- URL: https://stackoverflow.com/questions/79562593/electron-vite-react-tailwindcss-v4
- Question author: BigBoss9324
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Ive got tailwindcss v4 to work with other applications as a vite plugin in the `vite.config.ts` file.

Similar to this:
```ts
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
});
```

I'm unsure if this is the correct approach when using electron-vite tho as every approach Ive attempted does not work.

**My `electron-vite` build is**

```
npm create @quick-start/electron@latest
```
```yaml
✔ Select a framework: › react
✔ Add TypeScript: …  / Yes
✔ Add Electron updater plugin: …  / Yes
✔ Enable Electron download mirror proxy: …  / Yes
```

Ive removed all files in `/assets` and added a single `global.css` that contains:

```css
@import "tailwindcss";
```



Im getting the error `Cannot find module '@tailwindcss/vite' or its corresponding type declarations.
` 
```ts

import tailwindcss from '@tailwindcss/vite'
```

My `electron.vite.config.ts` File looks like this
```ts
import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [react(), tailwindcss()]
  }
})
```

Ive already attempted to use a `postcss.config.js`. But In v4 it should be as easy as stated in the [tailwindcss-v4](https://tailwindcss.com/blog/tailwindcss-v4#simplified-installation) blog:


```
npm i tailwindcss @tailwindcss/postcss;
```

```ts
export default {
  plugins: ["@tailwindcss/postcss"],
};
```

```css
@import "tailwindcss";
```

I haven't found any documentation on this yet either.
Does someone have a fix?
