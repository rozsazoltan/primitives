# Stack Overflow Question 79760273 — Answers

- Question ID: 79760273
- Question title: Tailwind functional utilities
- Question URL: https://stackoverflow.com/questions/79760273/tailwind-functional-utilities
- Question author: melissa chow
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79760469
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79760273/tailwind-functional-utilities/79760469#79760469
- Question author: melissa chow

### Answer Markdown

With `--value(--progress-*)` you can only reference a namespace from `@theme`. 

```css
@theme {
  --progress-none: 0;
  --progress-half: 50;
  --progress-full: 100;
}

@utility progress-* {
  --progress-width: calc(--value(--progress-*) * 1%);
}
```

But I would simply add the `%` sign like this:
```css
@theme {
  --progress-none: 0%;
  --progress-half: 50%;
  --progress-full: 100%;
}

@utility progress-* {
  --progress-width: --value(--progress-*);
}
```

For example, if you want `progress-50` or `progress-1/2` to work, you can declare different `--value`s. If these require different `calc()` expressions, you can write the same CSS property multiple times - TailwindCSS will only keep the appropriate one.

```css
@utility progress-* {
  --progress-width: calc(--value(--progress-*, integer, [integer]) * 1%);
  --progress-width: calc(--value([ratio]) * 100%);
}
```
