# Stack Overflow Question 79514916 — Answers

- Question ID: 79514916
- Question title: postcss-import: /node_modules/tailwindcss/lib/index.js:1:1: Unknown word "use strict"
- Question URL: https://stackoverflow.com/questions/79514916/postcss-import-node-modules-tailwindcss-lib-index-js11-unknown-word-use-st
- Question author: kpg
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79515196
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79514916/postcss-import-node-modules-tailwindcss-lib-index-js11-unknown-word-use-st/79515196#79515196
- Question author: kpg

### Answer Markdown

Although you didn't share the list of installed packages or the PostCSS configuration file, I believe you're mistakenly trying to load the tailwindcss package in PostCSS, which worked fine up to v3. However, starting from v4, they split the plugins needed for the CLI and PostCSS from the main tailwind package. As a result, the PostCSS plugin is now in a separate package: `@tailwindcss/postcss` and `@tailwindcss/cli`.

The first step is to remove the unnecessary packages - which I don't fully know since you are not mentioned in the question -:
```none
npm uninstall tailwindcss postcss-import autoprefixer
```

Even if you want to integrate TailwindCSS with PostCSS at this point, you only need `tailwindcss`, `postcss`, and `@tailwindcss/postcss`, like this:
```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {}, /* instead of tailwindcss */
  }
}
```

* [Install TailwindCSS v4 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss)
