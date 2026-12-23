# Stack Overflow Question 61949967

- Question ID: 61949967
- Title: How do I add tailwindcss to vite version 0 to 3? (not including V4)
- URL: https://stackoverflow.com/questions/61949967/how-do-i-add-tailwindcss-to-vite-version-0-to-3-not-including-v4
- Question author: Denis Tsoi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using [vite](https://github.com/vuejs/vite) `0.16.6` and wanted to migrated a vuepress site to using vite.

However I was unsure how to configure vite to using tailwindcss.

in my `index.css`

```
@tailwind base;
@tailwind components;
@tailwind utilities;

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
```
