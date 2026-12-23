# Stack Overflow Question 79568691

- Question ID: 79568691
- Title: TailwindCSS v4 does not generate certain styles when using prefix
- URL: https://stackoverflow.com/questions/79568691/tailwindcss-v4-does-not-generate-certain-styles-when-using-prefix
- Question author: user435421
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using a prefix to distinguish my styling from 3rd party clases. When **not** using the prefix, this works fine:

    fixed h-[5px] bg-green top-0 left-0 z-1000

 
When using the prefix **top** and **left** styles are **not getting generated** in the tailwind css file at all while other are fine.

    tw:fixed tw:h-[5px] tw:bg-green tw:top-0 tw:left-0 tw:z-1000

**Update:**
I am using `@tailwind` and `tailwind.config` because this is the only way I was able to shake off all the unnecessary tailwind styles. There is a 3rd party element using class `outline` (and a few more basic tailwind's class names) and tailwind thinks it is it's style so tailwind generates `outline` style in it's css file which messes up the interface.

I have tried using `@import "tailwindcss" prefix(tw);` and other combinations but this way all the trash styles are present in the generated css which messes things up.

`index.css` content: 
```css
@config "../../tailwind.config.js";

@tailwind base;
@tailwind components;
@tailwind utilities;

/* ... */
```

`tailwind.config.js`
```js
/** @type {import('tailwindcss').Config} */
export default {
  mode: "jit",
  prefix: "tw",
  content: ["./src/**/*.{js,jsx,ts,tsx,css}"],
  theme: {
    colors: {
      'green': '#4287f5'
    }
  }
}
```
