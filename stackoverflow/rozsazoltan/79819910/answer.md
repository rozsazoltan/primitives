# Stack Overflow Question 79819910 — Answers

- Question ID: 79819910
- Question title: Tailwind CSS v4 Vite plugin through npm:vite Can't resolve 'tailwindcss' error
- Question URL: https://stackoverflow.com/questions/79819910/tailwind-css-v4-vite-plugin-through-npmvite-cant-resolve-tailwindcss-error
- Question author: トロイ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79819914
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79819910/tailwind-css-v4-vite-plugin-through-npmvite-cant-resolve-tailwindcss-error/79819914#79819914
- Question author: トロイ

### Answer Markdown

The issue is that you didn't properly install the `tailwindcss` dependency - you only installed `@tailwindcss/vite`, but you need both.

* https://tailwindcss.com/docs/installation/using-vite

`@tailwindcss/vite`, as you used it, is correctly responsible for loading the Vite plugin, while `tailwindcss` - which you're missing - is required for importing it inside your CSS file:
```css
@import "tailwindcss";
```

Carefully reading the error message, it's clear that the issue does not refer to Vite but to your main CSS file.

```json
{
  "tasks": {
    "dev": "deno run -A --watch main.ts",
    "vite": "deno run -A vite"
  },
  "imports": {
    "@tailwindcss/vite": "npm:@tailwindcss/vite",
    "tailwindcss": "npm:tailwindcss@^4.0.0"
  }
}
```
