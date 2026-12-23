# Stack Overflow Question 76660163

- Question ID: 76660163
- Title: CSS from tailwind.admin.config.js not overriding tailwind.config.js when using @config directive
- URL: https://stackoverflow.com/questions/76660163/css-from-tailwind-admin-config-js-not-overriding-tailwind-config-js-when-using
- Question author: Phong Vũ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using Vite.js and React for this Project.
I have a `tailwind.admin.css` like example in docs
```js
@config './configs/tailwind.admin.config.js';

@tailwind base;
@tailwind components;
@tailwind utilities;
```

And this is my `tailwind.admin.config.js`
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

But primary still `#0090DA` like the config in `tailwind.config.js`

In CSS file can find **tailwind.admin.config.js** so the link is right (if it is not right the terminal will warning). So I try modify `tailwind.admin.config.js`
```js
/** @type {import('tailwindcss').Config} */

console.log(123123123)
export default function a() {
  console.log(12312312312312312312)
  return {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
      extend: {},
      colors: {
        secondary: '#999999',
        primary: '#000000',
      },
    },
  }
}
```

And I found that there is no console. SO that I think for some reason it has not call the function inside the module when declare `@config './configs/tailwind.admin.config.js'`

Can you show me where I have gone wrong and how to fix it, please.

Where I have gone wrong and how to fix it.
