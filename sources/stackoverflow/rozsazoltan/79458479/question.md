# Stack Overflow Question 79458479

- Question ID: 79458479
- Title: How to set a backgroundImage in Tailwind CSS without tailwind.config.js?
- URL: https://stackoverflow.com/questions/79458479/how-to-set-a-backgroundimage-in-tailwind-css-without-tailwind-config-js
- Question author: vaishnavi kulbhaje
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using React with Vite and Tailwind CSS 10.9.1 (latest version). However, my project does not have a `tailwind.config.js` file—only a `vite.config.js`.

I want to set a background image using Tailwind CSS.

**mountain.jsx**
```html
<div class="bg-[url(/img/mountains.jpg)] ..."></div>
```

**vite.config.js**
```js
theme: {
  backgroundImage: {
    'sky': "url('./src/assets/sapfix-bg.png')",
  },
}
```

**sky.jsx**
```html
<div classname="bg-sky ..."></div>
```

I'm expecting answers that suggest alternative ways to set a background image in Tailwind CSS latest version (2025).
