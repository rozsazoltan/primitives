# Stack Overflow Question 79828901 — Answers

- Question ID: 79828901
- Question title: Disable automatic source detection when use `@tailwind utilities`
- Question URL: https://stackoverflow.com/questions/79828901/disable-automatic-source-detection-when-use-tailwind-utilities
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79830469
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79828901/disable-automatic-source-detection-when-use-tailwind-utilities/79830469#79830469
- Question author: rozsazoltan

### Answer Markdown

Yes, I tested it. `source(none)`, although undocumented, also works with `@tailwind utilities`.

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);

@layer utilities {
  #top-sellers {
    @tailwind utilities source(none); /* HERE */
  }
}
```

`@tailwind utilities` is basically a leftover from v3 and is no longer recommended for use. Instead, `@import "tailwindcss/utilities.css"` also works, but in this case, placing it into a layer must be done during the import, like this:

* [With the removal of the important property, what is the alternative selector strategy in TailwindCSS v4? (another comment)](https://github.com/tailwindlabs/tailwindcss/discussions/15866#discussioncomment-15083282)
* https://tailwindcss.com/docs/preflight#disabling-preflight

```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);

#top-sellers {
  @import "tailwindcss/utilities.css" layer(utilities) source(none); /* HERE */
}
```

Don't forget that by disabling automatic source detection, you have to declare every source yourself using the `@source` directive (known as `content` in v3).

* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive)
* [Disabling automatic detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection)
* [Automatic Source Detection from TailwindCSS v4 (instead of `content` property)](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
