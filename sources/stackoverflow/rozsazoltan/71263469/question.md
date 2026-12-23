# Stack Overflow Question 71263469

- Question ID: 71263469
- Title: TailwindCSS build is not working for Shopify theme
- URL: https://stackoverflow.com/questions/71263469/tailwindcss-build-is-not-working-for-shopify-theme
- Question author: Pratik Patel
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to generate CSS code by compiling tailwind base, components and utilities to develop Shopify theme.

**tailwind.config.json**
```js
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**application.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Executing below code:**
```none
npx tailwindcss build -i  src/styles/application.css -o src/styles/tailwind.css
```

> warn - No utility classes were detected in your source files. If this is unexpected, double-check the `content` option in your Tailwind CSS configuration.

**Screenshot**

![terminal screenshot after running above code][1]

  [1]: https://i.sstatic.net/7pQOm.png
