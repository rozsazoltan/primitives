# Stack Overflow Question 79507533

- Question ID: 79507533
- Title: React UI doesn't render with Tailwind v3?
- URL: https://stackoverflow.com/questions/79507533/react-ui-doesnt-render-with-tailwind-v3
- Question author: Lewis
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Having trouble even understanding why my React app isn't rending properly. I'm guessing it is TailwindCSS/PostCSS screwing up. When running or building it, I don't get specific errors for this UI issue. 

Do I need both `tailwind.config.js` and `tailwind.config.ts`?

**global.css**
```css
@import "tailwindcss";

body {
  font-family: Arial, Helvetica, sans-serif;
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

@layer base {

}
```

**tailwind.config.js**
```js
@type {import('tailwindcss').Config}

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}
```
