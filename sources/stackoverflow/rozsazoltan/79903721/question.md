# Stack Overflow Question 79903721

- Question ID: 79903721
- Title: `prefix()` does not work for `tailwindcss/utilities.css` when preflight and theme are excluded
- URL: https://stackoverflow.com/questions/79903721/prefix-does-not-work-for-tailwindcss-utilities-css-when-preflight-and-them
- Question author: Phong Vũ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using TailwindCSS v4 in a widget that will be embedded into other websites. Because of this, I want to avoid global style conflicts, especially CSS normalization.

So instead of importing the full TailwindCSS (with theme and preflight), I only import the utilities:

```css
@import "tailwindcss/utilities" prefix(tw);
```

However, it seems that `prefix()` does not work in this case. In this case, it only recognizes utilities without a prefix.

```html
<!-- does not work, but I expected it to work -->
<div class="tw:flex tw:items-center"></div>

<!-- works, even though it shouldn't -->
<div class="flex items-center"></div>
```

If I use the original import, which includes the preflight and the default namespace values, the prefix works correctly, and TailwindCSS only generates utilities for classes that have the prefix (for example, it generates one for `tw:flex`, but not for `flex`).

```css
@import "tailwindcss" prefix(tw);
```

I don't need the default TailwindCSS styles (preflight) and layers (base, theme, ...), but I would like to use a prefix (`tw:`). How can I achieve this?
