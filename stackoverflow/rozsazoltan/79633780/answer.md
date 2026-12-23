# Stack Overflow Question 79633780 — Answers

- Question ID: 79633780
- Question title: Tailwind dont recognize className and dont generate css
- Question URL: https://stackoverflow.com/questions/79633780/tailwind-dont-recognize-classname-and-dont-generate-css
- Question author: Daniyar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79633790
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79633780/tailwind-dont-recognize-classname-and-dont-generate-css/79633790#79633790
- Question author: Daniyar

### Answer Markdown

**Important**: _The [question](https://stackoverflow.com/revisions/79633780/2) has been significantly modified, so the answer is no longer relevant; but it is nevertheless useful._

TailwindCSS v4 heavily relies on native CSS layers. It's important to understand that unlayered styles - like your `:root` - will always have higher specificity than any styles placed inside an `@layer`. That's why all default styling should be placed under `@layer base`, like this:

```css
@import "tailwindcss";

@layer base {
  :root {
    font-size: 1rem;
  }
}
```

* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow
