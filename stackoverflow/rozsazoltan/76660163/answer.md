# Stack Overflow Question 76660163 — Answers

- Question ID: 76660163
- Question title: CSS from tailwind.admin.config.js not overriding tailwind.config.js when using @config directive
- Question URL: https://stackoverflow.com/questions/76660163/css-from-tailwind-admin-config-js-not-overriding-tailwind-config-js-when-using
- Question author: Phong Vũ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76660346
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76660163/css-from-tailwind-admin-config-js-not-overriding-tailwind-config-js-when-using/76660346#76660346
- Question author: Phong Vũ

### Answer Markdown

### Solution # 1

You should declare the configuration using `module.exports` according to the [documentation](https://tailwindcss.com/docs/configuration).

##### tailwind.admin.config.js
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
    colors: {
      secondary: '#999999',
      primary: '#000000',
    },
  },
}
```

### Solution # 2

To use the `export` keyword, you need to use `.mjs`, which stands for Module JavaScript.

##### tailwind.admin.config.mjs
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
    colors: {
      secondary: '#999999',
      primary: '#000000',
    },
  },
}
```

<br>

### [`.mjs` vs `.js`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#aside_%E2%80%94_.mjs_versus_.js)

> It is good for clarity, i.e. it makes it clear which files are modules, and which are regular JavaScript.


### File Structure declared by your `content`

The file structure can be reconstructed from the provided code snippets as follows:

```
server
├── your-project
│   ├── app.css                      <--- 1. with your original @config
│   ├── configs
│   │   ├── tailwind.admin.config.js <--- 2. new config file (with your original content)
│   │   ├── src                      <--- 3. on your config file has relative path
│   │   │   ├── example.js
│   │   │   ├── example.ts
│   │   |   └── ...
│   │   └── index.html
...
```


If we consider the "general case", then this is indeed incorrect, but I am not familiar with your project and what you intend to create. However, I can show you where the problem might be. (Since I assume your `src` folder is not located inside the `configs` folder, and your `app.css` file is not outside the `src` folder.)

```
server
├── your-project
│   ├── tailwind.admin.config.js     <--- 2. new config file (with your original content)
│   ├── src                          <--- 3. on your config file has relative path
│   │   ├── app.css                  <--- 1. with @config './../tailwind.admin.config.js';
│   │   ├── example.js
│   │   ├── example.ts
│   │   └── ...
│   └── index.html
...
```
