# Stack Overflow Question 79616396

- Question ID: 79616396
- Title: How do I add Geist from the npm package to TailwindCSS 4?
- URL: https://stackoverflow.com/questions/79616396/how-do-i-add-geist-from-the-npm-package-to-tailwindcss-4
- Question author: SidKumarSingh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am new to web development. I have scaffolded a project using vite + React TS + tailwindcss. I am trying to make Geist (https://www.npmjs.com/package/geist) my default font for the entire project. I have been through a lot of documentation online as well as posts but there seems to be nothing on how to integrate this new npm package into Tailwind 4 (or maybe my knowledge is lacking).

Below are my key project files:

vite.config.ts

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss()
  ],
})
```

tailwind.config.ts

```
import defaultTheme from 'tailwindcss/defaultTheme'
import type { Config } from 'tailwindcss'
import { GeistSans } from 'geist/font/sans'

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-geist-sans)', ...defaultTheme.fontFamily.sans],
      },
    }
}
} satisfies Config;
```

src/App.tsx

```tsx
function App() {

  return (
    <>
      <button className="font-sans border-purple-500 border-2 text-purple-600 bg-white hover:border-transparent hover:text-white hover:bg-purple-600 rounded-full py-2 px-4">Save changes</button>
    </>
 );
}

export default App
```

src/index.css

```css
@import "tailwindcss";

@layer base {
  html {
    @apply font-sans;
  }
}
```

src/main.tsx

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GeistSans } from 'geist/font/sans'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <App />
  </StrictMode>
);
```

This is the html source of the page that loads in the browser.

```

<!doctype html>
<html lang="en">
  <head>
    <script type="module">import { injectIntoGlobalHook } from "/@react-refresh"
injectIntoGlobalHook(window);
window.$RefreshReg$ = () => {};
window.$RefreshSig$ = () => (type) => type;</script>

    <script type="module" src="/@vite/client"></script>

    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vite + React + TS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx?t=1746957806657"></script>
  </body>
</html>
```

What am I doing wrong and how do I fix it please?
