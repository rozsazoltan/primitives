# Stack Overflow Question 79797462

- Question ID: 79797462
- Title: How to properly configure Tailwind v4 with @tailwindcss/vite in a monorepo for shared UI components?
- URL: https://stackoverflow.com/questions/79797462/how-to-properly-configure-tailwind-v4-with-tailwindcss-vite-in-a-monorepo-for-s
- Question author: Amin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm working on a Vue 3 monorepo with the following structure:

```none
packages/
└── ui/
    ├── src/
    │   ├── components/
    │   │   └── *.vue
    │   └── assets/
    │       └── tailwind.css
    └── package.json

web-admin/
├── src/
│   ├── main.ts
│   └── components/
│       └── *.vue
├── vite.config.ts
└── package.json

web-panel/
├── src/
│   ├── main.ts
│   └── components/
│       └── *.vue
├── vite.config.ts
└── package.json
```

The `ui` package contains shared components used by both `web-admin` and `web-panel`. Tailwind CSS is defined in `ui/src/assets/tailwind.css` and I'm using Tailwind v4 with `@tailwindcss/vite`.

But the Tailwind CSS which are for shared components not built.

I'm using Vue 3 on both `web-admin` and `web-panel` projects.

**vite.config.js**

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss({
      optimize: {
        minify: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@ui': path.resolve(__dirname, '../../packages/ui/src'),
    },
  },
}
```
