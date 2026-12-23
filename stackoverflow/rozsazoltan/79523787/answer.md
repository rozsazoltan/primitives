# Stack Overflow Question 79523787 — Answers

- Question ID: 79523787
- Question title: DaisyUI themes are not working for Vite + React project
- Question URL: https://stackoverflow.com/questions/79523787/daisyui-themes-are-not-working-for-vite-react-project
- Question author: nidhishree rao
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79523936
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79523787/daisyui-themes-are-not-working-for-vite-react-project/79523936#79523936
- Question author: nidhishree rao

### Answer Markdown

The light theme is perfect; it looks exactly as shown in the screenshot.

To change the default theme, you need to set another theme as the default, like this (set cupcake as default):
```css
@import "tailwindcss";
@plugin "daisyui"{
  themes: light, dark --prefersdark, cupcake --default;
}
```
* [DaisyUI playground with TailwindCSS v4](https://play.tailwindcss.com/VQXsTwlh7l?file=css)

If you want to use the light theme by default but are curious about how to apply the cupcake theme, the answer is that you need to set the cupcake theme in the `data-theme` attribute of one of the parent elements. You can set this either within a specific div for a limited scope or in the body to apply it to the entire page.
```css
@import "tailwindcss";
@plugin "daisyui"{
  themes: light --default, dark --prefersdark, cupcake;
}
```
```html
<body data-theme="cupcake">
  ...
</body>
```
* [DaisyUI playground with TailwindCSS v4](https://play.tailwindcss.com/0aExM8NHKk?file=css)
