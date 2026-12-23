# Stack Overflow Question 79566892

- Question ID: 79566892
- Title: Tailwind CSS classes not applying in Next.js 15 app using Turbopack
- URL: https://stackoverflow.com/questions/79566892/tailwind-css-classes-not-applying-in-next-js-15-app-using-turbopack
- Question author: Adriano Faletar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m using the latest version of Next.js with Turbopack and trying to set up Tailwind CSS, but it’s not being applied at all.

I followed the Next.js, but styles don’t work. No errors during compilation, but the browser just renders unstyled HTML.

Here’s what I have:

postcss.config.js:
```
const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
```

package.json:
```
{
  "name": "somm",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "next": "15.3.0"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "@tailwindcss/postcss": "^4",
    "tailwindcss": "^4"
  }
}
```


app/globals.css:
```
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
  font-family: Arial, Helvetica, sans-serif;
}
```

app/layout.tsx includes:
`import './globals.css'
`

I tried setting up Tailwind CSS in a new Next.js app using the default app directory and Turbopack. I followed the official Tailwind installation steps, imported @tailwindcss/postcss in the postcss.config.js, and added the Tailwind directives to my globals.css.

I expected Tailwind classes like bg-gray-900 and text-4xl to apply styles when used in my components. However, they are not having any effect — my app renders as plain HTML with no Tailwind styling applied.

No errors are thrown in the terminal or browser console. I suspect Tailwind isn’t being picked up properly, but I’m not sure if it’s a problem with Turbopack, my config, or Tailwind 4.
