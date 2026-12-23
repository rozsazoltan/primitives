# Stack Overflow Question 79628732 — Answers

- Question ID: 79628732
- Question title: Why does using @theme with TailwindCSS v4.1 breaks my complete styling done from default TailwindCSS
- Question URL: https://stackoverflow.com/questions/79628732/why-does-using-theme-with-tailwindcss-v4-1-breaks-my-complete-styling-done-from
- Question author: Hardik Chudasama
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79628866
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79628732/why-does-using-theme-with-tailwindcss-v4-1-breaks-my-complete-styling-done-from/79628866#79628866
- Question author: Hardik Chudasama

### Answer Markdown

CSS requires that every line of code be terminated with a semicolon, so one is also needed at the end of `@import "tailwindcss"`:

```css
@import "tailwindcss";

@theme {
  /* ... */
}
```
