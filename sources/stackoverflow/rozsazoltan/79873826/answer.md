# Stack Overflow Question 79873826 — Answers

- Question ID: 79873826
- Question title: Tailwind CSS variant class not overriding base styles in React component
- Question URL: https://stackoverflow.com/questions/79873826/tailwind-css-variant-class-not-overriding-base-styles-in-react-component
- Question author: Gabriele Troviso
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79873857
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79873826/tailwind-css-variant-class-not-overriding-base-styles-in-react-component/79873857#79873857
- Question author: Gabriele Troviso

### Answer Markdown

Simply declare rules with stronger CSS specificity. If the tile class is always present, you can assume it for the variants as well:

```css
@layer components {
  .tile {
    @apply w-full min-h-24 sm:min-h-28 flex flex-col items-center justify-center
           gap-2 rounded-xl shadow-card transition hover:-translate-y-0.5
           focus-visible:outline-none bg-base-900 focus-visible:ring-2;
    box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08),
                0 10px 30px rgba(15, 23, 42, 0.08);
  }

  .tile.tile--ang {
    @apply text-ang-500;
  }
}
