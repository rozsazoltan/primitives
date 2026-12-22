# Stack Overflow Question 79772778 — Answers

- Question ID: 79772778
- Question title: How to make `@import`-like package references with `@source` for UI package
- Question URL: https://stackoverflow.com/questions/79772778/how-to-make-import-like-package-references-with-source-for-ui-package
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79772779
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79772778/how-to-make-import-like-package-references-with-source-for-ui-package/79772779#79772779
- Question author: rozsazoltan

### Answer Markdown

It's the wrong approach to require users of the UI package to register the package sources themselves. Instead, the package should deliver the necessary `@source`s embedded relatively within a CSS file.

```css
/* @org/component-library/index.css */
@source "./src"; /* or whatever */
```

Then ship this `index.css` file in the root folder so that you can give the following simple recommendation (with `@import` instead of `@source`) to those installing the UI package:
```css
  /* your-app/css/main.css */
  @import "tailwindcss";

+ @import "@org/component-library"; 
```
