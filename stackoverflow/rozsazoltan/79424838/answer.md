# Stack Overflow Question 79424838 — Answers

- Question ID: 79424838
- Question title: Unused classes and variables are included in the native CSS output of Tailwind
- Question URL: https://stackoverflow.com/questions/79424838/unused-classes-and-variables-are-included-in-the-native-css-output-of-tailwind
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79424839
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79424838/unused-classes-and-variables-are-included-in-the-native-css-output-of-tailwind/79424839#79424839
- Question author: rozsazoltan

### Answer Markdown

### Smooth over cross-browser inconsistencies by Preflight

Built on top of modern-normalize, Preflight is a set of base styles for Tailwind projects that are designed to smooth over cross-browser inconsistencies and make it easier for you to work within the constraints of your design system.

The documentation lists all the validated CSS settings that the preflight.css injects into the output.

* [Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

This configuration by default adds extra CSS settings to the result. This is not bad, but if it's not needed, you should remove the `preflight.css` from the multiple lines of code injected by `@import "tailwindcss";`.

```css
/* instead of @import "tailwindcss"; */

@layer theme, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
/* @import "tailwindcss/preflight.css" layer(base); # remove this for disable preflight */
@import "tailwindcss/utilities.css" layer(utilities);
```

### Automatic Source Detection

For the TailwindCSS v4 engine, we do not need to specify the sources we use. It automatically finds them. However, it may also search in the `node_modules` folder, where it can "incorrectly" detect classes that it assumes we are using. This is how unused classes can end up in the output.

* [How classes are detected](https://tailwindcss.com/docs/detecting-classes-in-source-files#how-classes-are-detected) - TailwindCSS v4 Docs
* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs

The detection, however, takes into account the rules listed in the `.gitignore` file and ignores the paths that are blocked there. Therefore, it is always a good idea to create a `.gitignore` and block `node_modules` in it:

```
/node_modules/
```

But you can still specify individual sources using the [`@source`](https://tailwindcss.com/docs/functions-and-directives#source-directive) directive.

#### How to can disable Automatic Source Detection?

When importing `tailwindcss`, you have the option to specify the source. You can provide a specific source, or use `"none"` to exclude everything. Later, you can expand the list of sources with the `@source` directive.

```css
@import "tailwindcss" source(none);

@source "../admin";
@source "../shared";
```

* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

### TailwindCSS v4.0.5

Use at least version v4.0.5 to ensure that only unused CSS variables are included in the output after the fix in the next PR.

* [`tailwindlabs/tailwindcss` PR #16211 - fix: only expose used CSS variable](https://github.com/tailwindlabs/tailwindcss/pull/16211)

### `@theme static` directive

While CSS variables written inside `@theme { ... }` will only be included in the output if they are used, we have the option to use `@theme static { ... }`, where variables written inside will always be statically included in the output.

Extra: Make sure that the file where you declare the `@theme` variables is also excluded from discovery. I did this in a JS file for PostCSS, and it ended up in the TailwindCSS discovery process, which detected that I was using the CSS variable and kept it in the final result.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
