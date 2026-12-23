# Stack Overflow Question 79772778

- Question ID: 79772778
- Title: How to make `@import`-like package references with `@source` for UI package
- URL: https://stackoverflow.com/questions/79772778/how-to-make-import-like-package-references-with-source-for-ui-package
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

From TailwindCSS v4, you can manually control [automatic source detection](https://stackoverflow.com/a/79433685/15167500) using `@source`. If I now want to map the internal files of a custom UI package so that they are included in the generated CSS, I have to provide such an ugly relative path as a documentation step for users of my UI package:
```css
  /* your-app/css/main.css */
  @import "tailwindcss";

  /* relative path from your main.css to package */
+ @source "./../node_modules/@org/component-library";
```

It seems I have to resort to this, since for optimization reasons, it ignores all packages in `node_modules` by default.

How can I provide a nicer alternative instead of the previous approach, like this:
```css
  /* your-app/css/main.css */
  @import "tailwindcss";

+ @source "@org/component-library";
```
