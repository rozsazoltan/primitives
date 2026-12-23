# Stack Overflow Question 79877330 — Answers

- Question ID: 79877330
- Question title: StencilJS is not capable of importing CSS files from dependencies via PostCSS
- Question URL: https://stackoverflow.com/questions/79877330/stenciljs-is-not-capable-of-importing-css-files-from-dependencies-via-postcss
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79877331
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79877330/stenciljs-is-not-capable-of-importing-css-files-from-dependencies-via-postcss/79877331#79877331
- Question author: rozsazoltan

### Answer Markdown

Since the `@stencil-community/postcss` plugin hasn't been updated for two years, it's possible that it still has gaps or bugs. It seems unable to resolve the paths corresponding to dependency names. Reference the CSS file you want to import directly.

It's important that, relative to the CSS file's location, you also need to locate the `node_modules` folder.

**./src/global/global.css**
```css
@import "./../../node_modules/tailwindcss/index.css";
```

Note: the file imported by the package may not be `index.css`; you can check this in the dependency's `package.json`. In the case of TailwindCSS, they referenced the `index.css` file.
