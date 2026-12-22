# Stack Overflow Question 79714575

- Question ID: 79714575
- Title: How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?
- URL: https://stackoverflow.com/questions/79714575/how-can-i-insert-a-custom-layer-between-tailwindcsss-default-base-components-a
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Although TailwindCSS has built-in layers with different levels of specificity, I'd like to declare my own custom layer. I want to set its priority higher than some TailwindCSS layers and lower than others.

This is what I tried:

```css
/* input.css */
@import "tailwindcss";

@layer theme, base, custom, components, utilities;
```

But the result was duplication.

```css
/* output.css */
@layer theme, base, custom, components, utilities;
@layer theme, base, components, utilities;
```
