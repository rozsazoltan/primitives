# Stack Overflow Question 75852201

- Question ID: 75852201
- Title: TailwindCSS classes in React Components
- URL: https://stackoverflow.com/questions/75852201/tailwindcss-classes-in-react-components
- Question author: Felix Heox
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using react with TailwindCSS. I want to have a div grid element with a dynamic row and col count. Because of this, when I pass in my tailwind classes to classNames of the div, I am using string interpolation: `<div className={grid grid-flow-dense grid-rows-${r} grid-cols-${c}}></div>` where r and c are variables (4 and 3 in my test case). My div does not correctly work, and renders a grid with 12 rows and 1 column. (I couldn't figure out how to show the backtick character in stack overflow so just imagine them around the string)

I tried a simple sanity check by using a string literal `<div className={"grid grid-flow-dense grid-rows-4 grid-cols-3"}></div>` and it suddenly works, creating a 4 x 3 grid. Why is this happening? 

Additionally, I found that if i use an arbitrary number like "grid-rows-42" tailwindCSS will not work. I was wondering if there is a way to generate the tailwind css on the fly using arbitrary values. For example, width class "w-16" exists already but "w-17" doesn't. So instead I can use "w-[17rem]" to generate it on the fly. Is there something similar for the "grid-rows" and "grid-cols" classes?

Edit: just in case below is my tailwind.config.js file:
```
/** @type {import('tailwindcss').Config} */
module.exports = {
  mode: 'jit',
  purge: [
    './public/**/*.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```
