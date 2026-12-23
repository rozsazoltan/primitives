# Stack Overflow Question 79819910

- Question ID: 79819910
- Title: Tailwind CSS v4 Vite plugin through npm:vite Can't resolve 'tailwindcss' error
- URL: https://stackoverflow.com/questions/79819910/tailwind-css-v4-vite-plugin-through-npmvite-cant-resolve-tailwindcss-error
- Question author: トロイ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have trouble on implementing TailwindCSS v4 on Deno. This is my structure:

**deno.json**
```json
{
  "tasks": {
    "dev": "deno run -A --watch main.ts",
    "vite": "deno run -A vite"
  },
  "imports": {
    "@std/assert": "jsr:@std/assert@1",
    "edge.js": "npm:edge.js@^6.3.0",
    "hono": "npm:hono@^4.10.5",
    "vite": "npm:vite@^7.2.2",
    "@tailwindcss/vite": "npm:@tailwindcss/vite"
  }
}
```

**vite.config.ts**
```js
import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwind()],
  server: {
    port: 5173, // dev server port
  },
  build: {
    outDir: "public/build",
    manifest: true,
    rollupOptions: {
      input: {
        app: "resources/css/app.css", // this is main CSS file with "@import "tailwindcss";"
      },
    },
  },
});
```

**resources/css/app.css**
```css
@import "tailwindcss";
```

Now in my `.edge` file I tried to import the CSS link.
```html
<link rel="stylesheet" href="http://localhost:5173/resources/css/app.css">
```

This is what I receive:
```none
[vite] Internal server error: Can't resolve 'tailwindcss' in '/path/to/project/resources/css'
  Plugin: @tailwindcss/vite:generate:serve
  File: /path/to/project/resources/css/app.css?direct
    at finishWithoutResolve (...)
    [...]
```

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/KnVkf6IG.png

I tried enabling this node_modules directory in deno.json

"nodeModulesDir":"auto"

But I still receive the same error.

Any solution for this?
