# Stack Overflow Question 79616167

- Question ID: 79616167
- Title: Why tailwind-scrollbar plugin doesn't work?
- URL: https://stackoverflow.com/questions/79616167/why-tailwind-scrollbar-plugin-doesnt-work
- Question author: andre
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have already followed all installation steps either from the documentation or from tutorial videos. I see that my configuration is already correct, but the scrollbar still didn't work properly.

**package.json**
```json
{
  "scripts": {
    "tailwind": "tailwindcss -i ./src/main/resources/static/css/input.css -o ./src/main/resources/static/css/styles.css --watch"
  },
  "dependencies": {
    "@tailwindcss/cli": "^4.0.15",
    "tailwindcss": "^4.0.15"
  },
  "devDependencies": {
    "tailwind-scrollbar": "^4.0.2"
  }
}
```

**tailwind.config.js**
```js
module.exports = {
  content: ["./src/main/resources/templates/**/*.html"],
  theme: {
    extend: {},
  },
  plugins: [require("tailwind-scrollbar")],
};
```

I want to use scrollbar here:
```html
<section class="font-opensans pb-4 overflow-x-scroll scrollbar scrollbar-thumb-red-500 scrollbar-track-red-100">
  <table class="w-500">
    <thead></thead>
    <tbody></tbody>
  </table>
</section>
```

Could you guys help me to find what's wrong with my code?
