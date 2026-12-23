# Stack Overflow Question 79638676

- Question ID: 79638676
- Title: Tailwind CSS v4 with Sass: Changes to SCSS Not Reflected Automatically
- URL: https://stackoverflow.com/questions/79638676/tailwind-css-v4-with-sass-changes-to-scss-not-reflected-automatically
- Question author: tnina
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm currently working on a web project using Tailwind CSS v4 along with Sass without any framework. Since Tailwind CSS v4 no longer supports Sass directly, I’ve set up a build pipeline as a workaround.

## Project Setup
I’ve split the styles into two files:

`input.scss` – Contains my custom SCSS styles.

`input.css` – Imports Tailwind and the compiled SCSS.

This structure is necessary because Sass does not support importing Tailwind directives (e.g., `@import "tailwindcss";`) directly.

## Build Pipeline
Here's how the build process works:

1. Write styles in `input.scss`.
 
2. This file is compiled into `dist/temp.css` by Sass.
 
3. `input.css` imports both Tailwind and the compiled CSS (`temp.css`).
 
4. Tailwind processes `input.css` and outputs the final result to `dist/output.css`.

I orchestrate the build using the following scripts in `package.json`:

```
"scripts": {
  "sass": "sass --no-source-map src/stylesheets/input.scss dist/temp.css",
  "tailwind": "npx @tailwindcss/cli -i ./src/stylesheets/input.css -o ./dist/output.css --watch",
  "watch:sass": "chokidar 'src/stylesheets/**/*.scss' -c 'npm run sass'",
  "dev": "npm run sass && concurrently \"npm run watch:sass\" \"npm run tailwind\""
}
```


## Problem
The issue arises when modifying `input.scss`. Changes to HTML files trigger a live reload as expected. However, changes to `input.scss` do not reflect on the webpage, even after manually reloading the browser.

To see updates, I must manually rerun `npm run dev` in terminal, which is tedious and defeats the purpose of a development watch mode. I try including a `browser-sync` setup but it seems to not work.

## Folder Structure (Simplified)
```
/dist/
  └── output.css
  └── temp.css
/src/stylesheets/
  └── input.scss
  └── input.css
/package.json
```


## input.css
```
@import "tailwindcss";
@import "../../dist/temp.css";
```

## Question
How can I get changes in `input.scss` to trigger a rebuild and reflect automatically in the browser during development? Is there a better way to structure the pipeline or improve the watch setup to make SCSS changes live-reload properly?
