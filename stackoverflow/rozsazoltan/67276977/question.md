# Stack Overflow Question 67276977

- Question ID: 67276977
- Title: Can tailwind colors be referenced from CSS?
- URL: https://stackoverflow.com/questions/67276977/can-tailwind-colors-be-referenced-from-css
- Question author: Naresh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have some custom colors in my tailwind.config.js:

```js
colors: {
  primary: {
    500: '#0E70ED',
    600: '#0552b3'
  }
}
```

I want to use them in my CSS files. Is there a way to replace `#0e70ed` below with `primary-500`?

```css
.prose a.custom-link {
  color: #0e70ed;
}
```
