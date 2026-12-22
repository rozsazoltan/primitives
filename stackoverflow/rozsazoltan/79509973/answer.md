# Stack Overflow Question 79509973 — Answers

- Question ID: 79509973
- Question title: Tailwind CSS not generating standard utility classes however arbitrary classes working fine
- Question URL: https://stackoverflow.com/questions/79509973/tailwind-css-not-generating-standard-utility-classes-however-arbitrary-classes-w
- Question author: xantin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79509987
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79509973/tailwind-css-not-generating-standard-utility-classes-however-arbitrary-classes-w/79509987#79509987
- Question author: xantin

### Answer Markdown

It looks like you've installed TailwindCSS v4, but you're using deprecated `@tailwind` directives. From v4 onwards, reference Tailwind in CSS like this:

**index.css**
```css
/*
  DEPRECATED
@tailwind base;
@tailwind components;
@tailwind utilities;
*/

@import "tailwindcss";
```
