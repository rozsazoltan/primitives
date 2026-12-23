# Stack Overflow Question 79722194 — Answers

- Question ID: 79722194
- Question title: bg-muted not working in Tailwind CSS v4 with custom CSS variables
- Question URL: https://stackoverflow.com/questions/79722194/bg-muted-not-working-in-tailwind-css-v4-with-custom-css-variables
- Question author: sameerdayer
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79724947
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79722194/bg-muted-not-working-in-tailwind-css-v4-with-custom-css-variables/79724947#79724947
- Question author: sameerdayer

### Answer Markdown

Starting with TailwindCSS v4, there is no `tailwind.config.js`.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

Instead, use the CSS-first configuration approach.

* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [What are theme variables?](https://tailwindcss.com/docs/theme#what-are-theme-variables) - TailwindCSS v4 Docs
* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@layer base {
  :root {
    --muted: 0 0% 96.1%;
    --muted-foreground: 0 0% 45.1%;
  }
  .dark {
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
  }
}

@theme inline {
  --color-muted: hsl(var(--muted));
  --color-muted-foreground: hsl(var(--muted-foreground));
}
```

* https://play.tailwindcss.com/xPkokCcN6S?file=css

Or, if you no longer want to reference global variables in the new CSS-first configuration, keep in mind that `@theme` already declares global variables, which you can override in dark mode.

* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500) - StackOverflow
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500) - StackOverflow
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500) - StackOverflow

```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-muted: hsl(0 0% 96.1%);
  --color-muted-foreground: hsl(0 0% 45.1%);
}

@layer theme {
  :root, :host {
    @variant dark {
      --color-muted: hsl(0 0% 14.9%);
      --color-muted-foreground: hsl(0 0% 63.9%);
    }
  }
}
```

* https://play.tailwindcss.com/dt9yiqdfmr?file=css
