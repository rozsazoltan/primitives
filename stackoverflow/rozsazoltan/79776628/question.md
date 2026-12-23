# Stack Overflow Question 79776628

- Question ID: 79776628
- Title: Tailwind CSS not applying cursor-pointer automatically to <a> and <button> in React + Vite
- URL: https://stackoverflow.com/questions/79776628/tailwind-css-not-applying-cursor-pointer-automatically-to-a-and-button-in-re
- Question author: Pawan Saini
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CSS with React and Vite. I noticed that I have to manually add `cursor-pointer` to `<a>` and `<button>` elements for the pointer cursor to appear.

I thought Tailwind would handle this automatically for interactive elements. Am I missing something in my setup, or is this the expected behavior?

```html
<button className="bg-blue-500 text-white p-2">
  Buy Now
</button>
<a href="#" className="text-blue-500">
  View Morew
</a>
```

In this case, the cursor does not change to a pointer unless I add `cursor-pointer`.
