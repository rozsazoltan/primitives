# Stack Overflow Question 79706582 — Answers

- Question ID: 79706582
- Question title: Tailwind styles not applying when publishing React component library with Rollup
- Question URL: https://stackoverflow.com/questions/79706582/tailwind-styles-not-applying-when-publishing-react-component-library-with-rollup
- Question author: Andrian
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79706635
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79706582/tailwind-styles-not-applying-when-publishing-react-component-library-with-rollup/79706635#79706635
- Question author: Andrian

### Answer Markdown

It's great that you're using `postcss.config.mjs`. In your `rollup.config.js`, correct the reference so that it loads the `.mjs` file.

**rollup.config.js**
```js
import postcss from "rollup-plugin-postcss";

export default {
  plugins: [
    postcss({
      config: {
        path: "./postcss.config.mjs", // instead of "./postcss.config.js"
      },
    }),
  ],
};
```
