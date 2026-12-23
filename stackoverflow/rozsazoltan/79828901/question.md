# Stack Overflow Question 79828901

- Question ID: 79828901
- Title: Disable automatic source detection when use `@tailwind utilities`
- URL: https://stackoverflow.com/questions/79828901/disable-automatic-source-detection-when-use-tailwind-utilities
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

With shorthand import, this is easy:
```css
@import "tailwindcss" source(none);
```

Although the documentation addresses what happens if I don't use `@import "tailwindcss";`:
* https://tailwindcss.com/docs/preflight#disabling-preflight
> ```css
> @import "tailwindcss/utilities.css" layer(utilities) source(none);
> ```

`@import` cannot be used embedded - to achieve a behavior similar to the v3 important strategy - which is why I use `@tailwind utilities;`. The documentation doesn't cover this.
* [Selector strategy with `important` property in TailwindCS v3](https://v3.tailwindcss.com/docs/configuration#selector-strategy)
* [With the removal of the `important` property, what is the alternative selector strategy in TailwindCSS v4?](https://github.com/tailwindlabs/tailwindcss/discussions/15866#discussioncomment-11953841)

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
/* For disable Preflight just don't import preflight.css */
/* See more: https://tailwindcss.com/docs/preflight#disabling-preflight */
/* @import "tailwindcss/preflight.css" layer(base); */

@custom-variant dark (&:where(.dark, .dark *));
@source "./../../../resources/views/livewire/pulse/top-sellers.blade.php";

@theme {
  /* ... */
}

@layer utilities {
  #top-sellers {
    @tailwind utilities; /* HERE */
  }
}
```

I can't find a solution for how to enforce `source(none)` if I use `@tailwind utilities` inside nested CSS (instead of `@import "tailwindcss/utilities.css"`). How can automatic source detection be disabled in this configuration case?
