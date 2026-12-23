# Stack Overflow Question 79648382

- Question ID: 79648382
- Title: How to import a CSS font conditional on `html[lang]` attribute
- URL: https://stackoverflow.com/questions/79648382/how-to-import-a-css-font-conditional-on-htmllang-attribute
- Question author: Anton Strogonoff
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Considering `@import` statements are top-level only, is there a viable alternative to this invalid code:

```css
html[lang=ja] {
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@100..900&display=swap');

  article {
    font-family: "Noto Sans JP", sans-serif;
  }
}
```

The goal is to prevent browsers from downloading unused font without complicating site build process.
