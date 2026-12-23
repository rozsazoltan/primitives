# Stack Overflow Question 79829663

- Question ID: 79829663
- Title: OKLCH colors are converted to LAB colors when I start using Rolldown-Vite instead of Vite
- URL: https://stackoverflow.com/questions/79829663/oklch-colors-are-converted-to-lab-colors-when-i-start-using-rolldown-vite-instea
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

There is a Vite project using TailwindCSS v4. v4 already targets Baseline 2023 and correctly uses `oklch()` colors.

**Input CSS**
```css
@theme {
  --color-demo: oklch(98% 0.006 251deg);
}
```

**Generated CSS** with Vite (in both dev and production mode)
```css
:root {
  --color-demo: oklch(98% 0.006 251deg);
}
```

However, as soon as I migrated my project to Rolldown-Vite, the colors appeared incorrectly in both dev and prod modes:

**Generated CSS** with Rolldown-Vite (in both dev and production mode)
```css
:root {
  --color-demo: #f6f9fc;
}

@supports (color: lab(0% 0 0)) {
  :root {
    --color-demo: lab(97.6739% -.628799 -2.15917);
  }
}
```

Since v4 targets Baseline 2023 browsers, and I don't want to support older browsers, I don't want this new type of conversion, because `oklch()` colors cannot be perfectly reconstructed in either HEX or LAB.

What causes the conversion in Rolldown-Vite, and how can it be prevented?
