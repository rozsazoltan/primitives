# Stack Overflow Question 79883073

- Question ID: 79883073
- Title: Vite not building Tailwind v4 CSS
- URL: https://stackoverflow.com/questions/79883073/vite-not-building-tailwind-v4-css
- Question author: Jason Ye
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a Svelte project that for a long time I used Tailwind v3 for, that I'm using Vite to build and Vercel to deploy. Then at some point I upgraded a bunch of packages, including upgrading Tailwind to v4, and after I upgraded everything my CSS broke.

When I run `vite dev`, my CSS loads properly. But when I run `vite build` and `vite preview`, or when I deploy to Vercel, I get told that `style.css` cannot be found. I've read a bunch of the Tailwind documentation and can't figure what I'm doing wrong. I've found some similar questions that seem to have been answered by including the `@config` line for v3 backwards compatibility, or fixing the `content` field in Tailwind's config, but I'm pretty sure I have those correct so I'm not sure what else is going wrong.  
  
Does anyone know what I might be doing wrong? Here are some relevant files:

**./src/app.html**
```html
<!DOCTYPE html>
<html lang="en">
	<head>
		<meta charset="utf-8" />
		<link rel="icon" href="/Wave.png" />
		<meta name="viewport" content="width=device-width, initial-scale=1" />
		<link href="/src/style.css" rel="stylesheet">
		%sveltekit.head%
	</head>
	<body data-sveltekit-preload-data="hover">
		<div style="display: contents">%sveltekit.body%</div>
	</body>
</html>
```

**./src/style.css**
```css
@import "tailwindcss";
@config "../tailwind.config.cjs";
```

**./tailwind.config.cjs**
```js
const config = {
  content: ['./src/**/*.{html,js,svelte,ts}', './node_modules/flowbite-svelte/**/*.{html,js,svelte,ts}'],

  plugins: [require('flowbite/plugin')],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        // flowbite-svelte
        primary: {
          50: '#FFF5F2',
          100: '#FFF1EE',
          200: '#FFE4DE',
          300: '#FFD5CC',
          400: '#FFBCAD',
          500: '#FE795D',
          600: '#EF562F',
          700: '#EB4F27',
          800: '#CC4522',
          900: '#A5371B'
        }
      }
    }
  }
};

module.exports = config;
```

**./vite.config.ts**
```js
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	plugins: [
		sveltekit(),
		tailwindcss(),],
	build: {
		outDir: './public'
	}
});
```

**./package.json**
```json
{
  "devDependencies": {
    "@sveltejs/kit": "^2.4.0",
    "mdi-svelte": "^1.1.2",
    "svelte": "^5.40.0",
    "svelte-copy": "^2.0.0",
    "vite": "^6.0.0"
  },
  "type": "module",
  "dependencies": {
    "@mdi/js": "^7.4.47",
    "@sveltejs/adapter-vercel": "^5.10.3",
    "@tailwindcss/vite": "^4.1.14",
    "tailwindcss": "^4.1.14",
    "flowbite": "^3.1.2",
    "flowbite-svelte": "^1.17.4"
  }
}
```

and here is roughly what my project's file structure looks like:  
[my project's file structure](https://i.sstatic.net/f5cAguQ6.png)
