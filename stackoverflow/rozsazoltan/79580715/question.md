# Stack Overflow Question 79580715

- Question ID: 79580715
- Title: The default classic styling of HTML elements is lost when I import TailwindCSS into my project
- URL: https://stackoverflow.com/questions/79580715/the-default-classic-styling-of-html-elements-is-lost-when-i-import-tailwindcss-i
- Question author: Ganesh Wadule
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a React app with TailwindCSS v4 and Vite. However, I've noticed that while the TailwindCSS classes work great, the default styles (e.g., button) completely disappear, and everything looks like plain text. How can I use TailwindCSS in a way that the default button styling doesn't disappear?

```js
const App = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-500">Text</h1>
      <button>Click Me</button>
      <h1>Text</h1>
    </div>
  )
}

export default App
```

|Button still no classic button style (currently)|Expected result with classic button style|
|---|---|
|[![Button still no classic button style][1]][1]|[![Expected result with classic button style][2]][2]|


  [1]: https://i.sstatic.net/CQU7S3rk.png
  [2]: https://i.sstatic.net/ZisXWDmS.png
