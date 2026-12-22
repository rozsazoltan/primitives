# Stack Overflow Question 71695814

- Question ID: 71695814
- Title: TailwindCSS does not discover class names used in the NPM package
- URL: https://stackoverflow.com/questions/71695814/tailwindcss-does-not-discover-class-names-used-in-the-npm-package
- Question author: dave izon
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have created a library in angular which is styled using tailwind. This is then been push to NPM and then imported into a new project, but the CSS is not getting applied. I have referenced the node-module path in my `tailwind.config.ts`:

```js
content: [
  "./src/**/*.{html,ts}",
  './node_modules/components-name/**/*.{html,js,ts}'
],
```

What am I missing?

Tailwind is working if I apply it directly to the new application, it just doesn't work with the imported library.
