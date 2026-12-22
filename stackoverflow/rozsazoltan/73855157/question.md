# Stack Overflow Question 73855157

- Question ID: 73855157
- Title: How to use TailwindCSS without Node.js and npm?
- URL: https://stackoverflow.com/questions/73855157/how-to-use-tailwindcss-without-node-js-and-npm
- Question author: Skull Crasher
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

To use TailwindCSS, I need to have Node.js and npm in order to install it via `npm install tailwindcss @tailwindcss/cli`.

However, I don't have the option to use Node.js and npm, so I'm looking for a workaround that would allow me to use the Tailwind CLI without having to install Node.js and npm.

I tried loading the `tailwindcss.js` file available from CDN servers as a module script, but I wasn't successful.

```html
<script type="module">
import tailwindcss from 'https://cdn.skypack.dev/pin/tailwindcss@v3.1.8-diwqGRTxzuOsx0Oh1GvI/mode=imports/optimized/tailwindcss.js';
</script>
```

Is it possible to use TailwindCSS without Node.js and npm?
