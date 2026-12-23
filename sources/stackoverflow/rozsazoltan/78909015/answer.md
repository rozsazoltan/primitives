# Stack Overflow Question 78909015 — Answers

- Question ID: 78909015
- Question title: Vite HMR update CSS file with Internal Server Error
- Question URL: https://stackoverflow.com/questions/78909015/vite-hmr-update-css-file-with-internal-server-error
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78909016
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78909015/vite-hmr-update-css-file-with-internal-server-error/78909016#78909016
- Question author: rozsazoltan

### Answer Markdown

Since we only added monitoring of `js` and `vue` files to the configuration of TailwindCSS, when changing TypeScript files, TailwindCSS does not recompile its class names, which results in an error in the `app.css` compiled by `laravel-vite-plugin` to file.

Therefore, the updated version of `app.css` during the HMR update event will contain an unknown error or errors, which may cause the error message.

The solution is to mark the monitoring of TypeScript files in the `tailwind.config.js` file.

**tailwind.config.js**
```js
export default {
  content: [
    './resources/**/*.blade.php',
    './resources/**/*.{js,ts,vue}', // added "./resources/**/*.ts"
  ],
}
```
