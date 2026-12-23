# Stack Overflow Question 79691837

- Question ID: 79691837
- Title: How to override theme variables in TailwindCSS v4 - @theme vs @layer theme vs :root
- URL: https://stackoverflow.com/questions/79691837/how-to-override-theme-variables-in-tailwindcss-v4-theme-vs-layer-theme-vs-r
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to understand how to properly override CSS variables in TailwindCSS v4. Here's a simple example of declaring a theme variable with `@theme`:
```css
@theme {
  --color-clifford: #bf79ea;
}
```

This works fine for the default theme. However, when I want to override this variable for a `dark:` variant, I encountered an answer which suggested following solution:
```css
@layer theme {
  :root, :host {
    @variant dark {
      --color-clifford: #7718b0;
    }
  }
}
```

Can someone explain the reasoning behind this solution?
