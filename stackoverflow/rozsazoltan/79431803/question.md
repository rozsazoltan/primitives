# Stack Overflow Question 79431803

- Question ID: 79431803
- Title: How can I convert `print:` and `screen:` variants to the new `@theme` style?
- URL: https://stackoverflow.com/questions/79431803/how-can-i-convert-print-and-screen-variants-to-the-new-theme-style
- Question author: Ian Vink
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In my `tailwind.config.js` from v3 I have this:

```js
screens: {
  print: { raw: "print" },
  screen: { raw: "screen" },
},
```

How can I convert that the new `@theme` style with CSS-first configuration?
