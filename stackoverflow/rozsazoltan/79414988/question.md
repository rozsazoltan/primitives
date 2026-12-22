# Stack Overflow Question 79414988

- Question ID: 79414988
- Title: Internal server error: [postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin
- URL: https://stackoverflow.com/questions/79414988/internal-server-error-postcss-it-looks-like-youre-trying-to-use-tailwindcss
- Question author: Iim Abdul Karim
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When I run this project using `npm run dev`, then my output errors:

> [vite] Internal server error: Failed to load PostCSS config
> 
> Error: Cannot find module 'tailwindcss'

> [vite] Internal server error: [postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin. The PostCSS plugin has moved to a separate package, so to continue using Tailwind CSS with PostCSS you'll need to install @tailwindcss/postcss and update your PostCSS configuration.

Here are the contents of `postcss.config.js`:
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

How can I solve this?
