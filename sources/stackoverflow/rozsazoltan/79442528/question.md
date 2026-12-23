# Stack Overflow Question 79442528

- Question ID: 79442528
- Title: TailwindCSS Styles Not Applying in Vite Component Library
- URL: https://stackoverflow.com/questions/79442528/tailwindcss-styles-not-applying-in-vite-component-library
- Question author: Zaid Masri
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

 I am building a reusable component library using Vite and TailwindCSS. The library is structured as follows:
```
.
├── lib
│   └── components-core
│       ├── tailwind.config.js
│       ├── vite.config.ts
│       ├── lib
│       ├── dist
│       │   ├── assets
│       │   │   ├── main.css
│       │   └── main.js
│       ├── src
│       │   ├── components
│       │   └── main.ts
```
Inside marketing-initiative/src/main.tsx, I import the compiled CSS like this:

`import "@massmarketlabs/components-core/dist/assets/main.css";`
However, the styles are not applying. My vite.config.ts for the library includes:
```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      include: ['lib/**/*'],
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'lib/main.ts'),
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react/jsx-runtime'],
    }
  },
});
```
I suspect Tailwind is not properly processing my component styles, or they are being stripped in production. How can I ensure that Tailwind styles from the component library are applied in the consuming application?
