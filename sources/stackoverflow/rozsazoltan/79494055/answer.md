# Stack Overflow Question 79494055 — Answers

- Question ID: 79494055
- Question title: How to avoid css bloat when using a tailwindcss component library?
- Question URL: https://stackoverflow.com/questions/79494055/how-to-avoid-css-bloat-when-using-a-tailwindcss-component-library
- Question author: wuarmin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79571509
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79494055/how-to-avoid-css-bloat-when-using-a-tailwindcss-component-library/79571509#79571509
- Question author: wuarmin

### Answer Markdown

This now depends on where the CSS is located where you declare the sources. It's better to use a relative path:

**./src/global.css**
```css
@import "tailwindcss";

@source "./../node_modules/shared-ui/dist/**/*.js"; /* without ' char */
```

The `node_modules` folder is automatically ignored by `gitignore`, so you can safely add the `shared-ui` package to the discovery source list.

However, I wouldn't define the files myself; the automatic source detection will handle it based on the path, you only need to add the folder:

**./src/global.css**
```css
@import "tailwindcss";

@source "./../node_modules/shared-ui/dist";
```

* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs 
