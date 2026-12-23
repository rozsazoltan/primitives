# Stack Overflow Question 79690921

- Question ID: 79690921
- Title: `backgroundImage` in tailwind.config.js not working after upgrade to TailwindCSS v4
- URL: https://stackoverflow.com/questions/79690921/backgroundimage-in-tailwind-config-js-not-working-after-upgrade-to-tailwindcss
- Question author: Chidimma Nworah
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need help find the cause to why backgroundImage stopped working after I had to upgrade to tailwind v4. I initially had one linear background set in the config which worked fine until I upgraded to v4. I was initially going to ignore that the bg was not showing until it is time I wanted to setup for an image. I have tried using the custom `"../public/image.jpg"` but it still won't work. However, when I pass the image url directly in tailwind like this: `bg-[url('../public/articlesbg.jpg')]`, it works.

but this doesn't work

`/tailwind.config.js`:
```js
backgroundImage: {
  "custom-orange": "linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%)",
  "article-image": "url('/articlesbg.jpg')",
},
```

Calling either of the bg in any component like this
```html
<div className="w-full h-screen bg-article-image bg-cover bg-center bg-no-repeat relative"></div>
```

Finally, this is the version of tailwind and more I have in my `package.json`:

```json
{
  "name": "client",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@emotion/styled": "^11.13.5",
    "@react-three/drei": "^10.3.0",
    "@react-three/fiber": "^9.1.2",
    "@tailwindcss/postcss": "^4.1.11",
    "autoprefixer": "^10.4.21",
    "axios": "^1.7.7",
    "framer-motion": "^11.18.2",
    "lucide-react": "^0.525.0",
    "next": "^15.0.3",
    "notistack": "^3.0.1",
    "postcss": "^8.5.6",
    "react": "^19.0.0-rc-66855b96-20241106",
    "react-dom": "^19.0.0-rc-66855b96-20241106",
    "react-icons": "^5.4.0",
    "react-intersection-observer": "^9.15.0",
    "sass": "^1.89.2",
    "sass-loader": "^16.0.5",
    "styled-components": "^6.1.13",
    "swiper": "^11.2.1",
    "tailwindcss": "^4.0.0",
    "three": "^0.177.0"
  },
  "devDependencies": {
    "babel-eslint": "^10.1.0",
    "eslint": "^8.57.1",
    "eslint-config-next": "^15.0.3"
  }
}
```

`/styles/global.css`:
```css
@import "tailwindcss";

:root {
  --background: #ffffff;
  --foreground: #171717;
  --green: #166534;
}

@media (prefers-color-scheme: dark) {
  :root {
    --background: #003011;
    --foreground: #ededed;
  }
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: Arial, Helvetica, sans-serif;
}
```
