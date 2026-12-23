# Stack Overflow Question 79486381 — Answers

- Question ID: 79486381
- Question title: Tailwind css isnt working in my react i.e it isnt being detected in my css files
- Question URL: https://stackoverflow.com/questions/79486381/tailwind-css-isnt-working-in-my-react-i-e-it-isnt-being-detected-in-my-css-files
- Question author: pranav s devang
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79486597
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79486381/tailwind-css-isnt-working-in-my-react-i-e-it-isnt-being-detected-in-my-css-files/79486597#79486597
- Question author: pranav s devang

### Answer Markdown

```none
npm install tailwindcss @tailwindcss/vite
```

* [Get started TailwindCSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Cannot build frontend using Vite with TailwindCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

I see you're using v4. The use of tailwind.config.js has been discontinued, and instead, you can use a simple CSS-first configuration.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

However, it's possible to use the legacy JavaScript-based configuration via the `@config` directive.

* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

There's no need to run the init process anymore during installation.

* [Deprecated `init` process](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

Just install the TailwindCSS Vite-integrated plugin.

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

Then, add this to your main CSS file:

```css
@import "tailwindcss";
```

And that's it! TailwindCSS v4 is now integrated into your project.
