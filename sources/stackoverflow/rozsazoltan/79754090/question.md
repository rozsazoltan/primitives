# Stack Overflow Question 79754090

- Question ID: 79754090
- Title: How to use nested CSS classes in Tailwind CSS v4.1 with CLI compiler (no tailwind.config.js support)
- URL: https://stackoverflow.com/questions/79754090/how-to-use-nested-css-classes-in-tailwind-css-v4-1-with-cli-compiler-no-tailwin
- Question author: DevWebTk
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using **Tailwind CSS v4.1** with the **Tailwind CLI compiler** (no `tailwind.config.js` support in this version). I want to understand the **proper way to write nested classes** (similar to SCSS nesting or `@apply` usage) in this setup.

I installed Tailwind v4.1 via npm and tried running it with the CLI:
```bash
npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch
```

Also, I tried writing nested classes using `@layer` and `@apply`, but Tailwind throws errors like `Unknown at rule @apply`.
```css
@layer components {
  .navbar-menu-link {
    @apply block 
    
    .navbar-menu-child {
      @apply flex
    }
  }
}
```

Why isn't the CSS nesting code I wrote working?
