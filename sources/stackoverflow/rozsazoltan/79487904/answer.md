# Stack Overflow Question 79487904 — Answers

- Question ID: 79487904
- Question title: Tailwind v4 @theme styles not showing up in storybook stylesheet
- Question URL: https://stackoverflow.com/questions/79487904/tailwind-v4-theme-styles-not-showing-up-in-storybook-stylesheet
- Question author: Jadam
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79488554
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79487904/tailwind-v4-theme-styles-not-showing-up-in-storybook-stylesheet/79488554#79488554
- Question author: Jadam

### Answer Markdown

### Storybook with TailwindCSS v4

Navigating to the TailwindCSS installation section in the Storybook documentation quickly reveals that - although no version number is mentioned - it only supports v3. There is no official installation guide for v4 yet.

* [Get started Storybook with TailwindCSS (v3)](https://storybook.js.org/recipes/tailwindcss) - Storybook Docs

Some related content:
* [`tailwindlabs/tailwindcss` #16451: Import external CSS](https://github.com/tailwindlabs/tailwindcss/discussions/16451#discussioncomment-12192545) - GitHub
* [How to install TailwindCSS v3](https://v3.tailwindcss.com/docs/installation) - TailwindCSS v3 Docs

### Color names

First of all, I'd like to point out that when declaring colors, it's not ideal to include the usage context in the color name itself.

For example, in `--color-text-muted`, the name implies that this color is specifically for text, but you set text color using the `text-{color}` class. This results in something like `text-text-muted`, which feels a bit odd.

Why shouldn't the muted color be used for backgrounds as well? In that case, it would look like `bg-text-muted`, which is also strange.

Instead, simply name the color `--color-muted`. That way, using it as `text-muted` or `bg-muted` makes it much more readable and intuitive.

### Source

Starting from TailwindCSS v4, automatic source detection eliminates the need to manually specify the file paths where you use TailwindCSS classes. However, if you use these classes in a file that is excluded due to a `.gitignore` rule, you must explicitly add it using the `@source` directive with relative path.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs
* [Explicitly registering sources](https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-registering-sources) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@source "../node_modules/@my-company/ui-lib";

@theme inline {
  --color-disabled: oklch(0.708 0 0);
  --color-muted: oklch(0.556 0 0);
  --color-default: oklch(0.439 0 0);
  /* lots of other color vars... */
}
```

Right now, if you use the `text-muted`, `bg-disabled`, and `border-default` classes, all three colors will be included in the compiled CSS because they have been used at least once.

### Include variable without using

Colors declared in `@theme` will only be included in the compiled CSS if they are used at least once. If you want them to be available even without usage, use the `@theme inline` function.

* [Referencing other variables by `@theme inline`](https://tailwindcss.com/docs/colors#referencing-other-variables) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@theme inline {
  --color-disabled: oklch(0.708 0 0);
  --color-muted: oklch(0.556 0 0);
  --color-default: oklch(0.439 0 0);
  --color-emphasis: oklch(0.371 0 0);
  --color-header: oklch(0.205 0 0);
  --color-link: oklch(0.205 0 0);

  --color-brand: oklch(0.4616 0.0757 170.11);
  --color-priority: oklch(0.7226 0.1352 50.08);
  --color-danger: oklch(0.5796 0.2219 19.61);

  --color-neutral-0: oklch(1 0 0);
  --color-neutral-25: oklch(0.9782 0.0035 39.48);
  --color-neutral-50: oklch(0.985 0 0);
  --color-neutral-100: oklch(0.97 0 0);
  --color-neutral-200: oklch(0.922 0 0);
  --color-neutral-300: oklch(0.87 0 0);
  --color-neutral-400: oklch(0.708 0 0);
  --color-neutral-500: oklch(0.556 0 0);
  --color-neutral-600: oklch(0.439 0 0);
  --color-neutral-700: oklch(0.371 0 0);
  --color-neutral-800: oklch(0.269 0 0);
  --color-neutral-900: oklch(0.205 0 0);


  /* lots of other color vars... */
}
```

Right now, all declared colors are included in the compiled CSS regardless of whether they are used or not.

### Use native CSS variables

If you need this for something other than TailwindCSS classes, why not simply declare native CSS variables?

```css
@import 'tailwindcss';

@theme {
  --color-neutral-0: oklch(1 0 0);
  --color-neutral-25: oklch(0.9782 0.0035 39.48);
  --color-neutral-50: oklch(0.985 0 0);
  --color-neutral-100: oklch(0.97 0 0);
  --color-neutral-200: oklch(0.922 0 0);
  --color-neutral-300: oklch(0.87 0 0);
  --color-neutral-400: oklch(0.708 0 0);
  --color-neutral-500: oklch(0.556 0 0);
  --color-neutral-600: oklch(0.439 0 0);
  --color-neutral-700: oklch(0.371 0 0);
  --color-neutral-800: oklch(0.269 0 0);
  --color-neutral-900: oklch(0.205 0 0);
}

@layer base {
  :root {
    --text-disabled: oklch(0.708 0 0);
    --text-muted: oklch(0.556 0 0);
    --text-default: oklch(0.439 0 0);
    --text-emphasis: oklch(0.371 0 0);
    --text-header: oklch(0.205 0 0);
    --text-link: oklch(0.205 0 0);

    --brand: oklch(0.4616 0.0757 170.11);
    --priority: oklch(0.7226 0.1352 50.08);
    --danger: oklch(0.5796 0.2219 19.61);
  }
}
```

Right now, the variables declared in `:root` are not tied to TailwindCSS classes; they are just available for you or your dependencies to use.
