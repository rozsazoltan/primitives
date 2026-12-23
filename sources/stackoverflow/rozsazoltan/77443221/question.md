# Stack Overflow Question 77443221

- Question ID: 77443221
- Title: Cannot apply unknown utility class `border-border` - the `border-border` class does not exist per TailwindCSS; even if I manually define it as a class
- URL: https://stackoverflow.com/questions/77443221/cannot-apply-unknown-utility-class-border-border-the-border-border-class-d
- Question author: Ahammed Nibras
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The `border-border` class does not exist. If `border-border` is a custom class, make sure it is defined within a `@layer` directive.

**globals.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
 
@layer base {
  * {
    @apply border-border; /* [ERROR]: Cannot apply unknown utility class `border-border` */
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

I don't know how this was happening. This was a React Next App with TailwindCSS the problem was happening in `tailwind.config.js` or `globals.css`.
