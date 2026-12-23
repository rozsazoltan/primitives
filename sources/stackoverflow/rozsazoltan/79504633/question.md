# Stack Overflow Question 79504633

- Question ID: 79504633
- Title: Vercel problem when deploying my Next.js project to Vercel
- URL: https://stackoverflow.com/questions/79504633/vercel-problem-when-deploying-my-next-js-project-to-vercel
- Question author: Agustin Tamagnone
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am having issues when I try to deploy my project in Vercel. The project is running locally perfectly. However, when I deploy the outcome and logs I get when deploying is the following:
```
Failed to compile.
node_modules/geist/dist/sans.js
An error occurred in `next/font`.
Error: Cannot find module '@tailwindcss/postcss'
Require stack:
- /vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js
- /vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/index.js
- /vercel/path0/node_modules/next/dist/build/webpack/config/index.js
- /vercel/path0/node_modules/next/dist/build/webpack-config.js
- /vercel/path0/node_modules/next/dist/build/webpack-build/impl.js
- /vercel/path0/node_modules/next/dist/compiled/jest-worker/processChild.js
    at Function.<anonymous> (node:internal/modules/cjs/loader:1225:15)
    at /vercel/path0/node_modules/next/dist/server/require-hook.js:55:36
    at Function.resolve (node:internal/modules/helpers:146:19)
    at loadPlugin (/vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:53:32)
    at /vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:185:56
    at Array.map (<anonymous>)
    at getPostCssPlugins (/vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/plugins.js:185:47)
    at async /vercel/path0/node_modules/next/dist/build/webpack/config/blocks/css/index.js:125:36
    at async /vercel/path0/node_modules/next/dist/build/webpack/loaders/next-font-loader/index.js:94:33
    at async Span.traceAsyncFn (/vercel/path0/node_modules/next/dist/trace/trace.js:157:20)
```

**Layout.tsx**
```js
import type { Metadata } from "next";
import "./globals.css";
import { GeistSans } from "geist/font/sans";

export const metadata: Metadata = {
  title: "Agustin Tamagnone",
  description: "Portfolio Agustin Tamagnone",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.className} font-sans`}>
        {children}
      </body>
    </html>
  );
}
```

**tailwind.config.ts**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        geist: ['var(--font-geist)'],
      },
    },
  },
  plugins: [],
}
```

**global.css**
```css
@import "tailwindcss";
    
:root {
  --background: #ffffff;
  --foreground: #171717;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #0a0a0a;
    --foreground: #ededed;
  }
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), sans-serif;
}
```

**next.config.ts**
```js
import type { NextConfig } from "next";
    
const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  transpilePackages: ["geist"],
};

export default nextConfig;
```

Does anyone happen to know what is this issue with next/font or the cannot find module TailwindCSS/PostCSS?

I tried reinstalling Tailwind. I also run a command of Codemod as recommended by Next.js, and tried modifying my `Layout.tsx`, `global.css`, `tailwind.config.ts` and `next.config.ts` files.
