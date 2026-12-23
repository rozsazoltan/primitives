# Stack Overflow Question 79423910

- Question ID: 79423910
- Title: TailwindCSS dark mode can't change <html> or add class="dark" tag on production
- URL: https://stackoverflow.com/questions/79423910/tailwindcss-dark-mode-cant-change-html-or-add-class-dark-tag-on-production
- Question author: Edvard Åkerberg
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Laravel with Vite and FluxUI (with Alpine.js) to implement a dark mode toggle in my application. Locally, everything works perfectly; the inline script in my `<head>` sets the dark class on the `<html>` element based on a value stored in localStorage (or system preference), and Tailwind's dark mode styles apply as expected.

However, when I deploy to production (using a Laravel Forge–provisioned server with Nginx), the page loads in light mode, and I see a mixed state (or sometimes no dark mode at all) even though the user preference is set to dark. I suspect something in the production build or server configuration is interfering with my inline script.

I tried to set it it's removed immediately, even if I do it in the console.

If in the console on the production server, write
```
Flux.dark = true
```

It prints true, but does not change to dark mode, impossible to set 
```html
<html class="dark">
```

tailwind.config.js
```js
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'selector',
  // ...
};
```

Some resources I'v tried to use
* [Flux UI: Segmented radio](https://fluxui.dev/docs/dark-mode#segmented-radio)
* [Dark Mode in TailwindCSS v4](https://tailwindcss.com/docs/dark-mode)
