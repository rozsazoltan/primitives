# Stack Overflow Question 79666425 — Answers

- Question ID: 79666425
- Question title: twMerge creating conflict between custom size/width and color classes
- Question URL: https://stackoverflow.com/questions/79666425/twmerge-creating-conflict-between-custom-size-width-and-color-classes
- Question author: TBH.
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79666459
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79666425/twmerge-creating-conflict-between-custom-size-width-and-color-classes/79666459#79666459
- Question author: TBH.

### Answer Markdown

You didn't share your v4 configuration, so your `border-x-xs` and `border-border` declarations aren't really clear. Starting with TailwindCSS v4, the JavaScript-based configuration has been removed by default, and instead, you configure these kinds of custom values using namespaces in a CSS-first configuration.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

It's important to note that for utilities like `border-width`, `width`, `height`, `margin`, `padding`, etc., the values are controlled by a central `--spacing` variable. As a result, you can't define new values for these by default. So valid widths would be something like `border-1` or `border-2`, but `border-xs` is not valid.

* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

You can customize these settings using the `@theme` directive, but as mentioned, since widths, heights, and other sizing values are governed by the central `--spacing`, it's not possible (and would be inconsistent) to define special `border-width` values. This somewhat explains why `tailwind-merge` might not properly interpret your input. Two different results in two similar-looking cases could be due to internal logic differences, so I'd suggest opening an issue in the repository.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

The `extendTailwindMerge` function in `tailwind-merge` also adapts to the namespaces used in the CSS-first configuration. As a result, `extend.theme.borderColor`, `extend.theme.borderWidth`, and `extend.theme.borderRadius` are no longer available.

In v4, the new namespace for `borderRadius` is `rounded-*`, which you can configure using `extend.theme.rounded` when using `extendTailwindMerge`.

* [Tailwind Merge Theme Configuration Keys](https://github.com/dcastil/tailwind-merge/blob/v3.3.1/docs/configuration.md#theme) - Tailwind Merge Docs

As I mentioned earlier, according to the v4 documentation, it's not possible to customize `border-color` or `border-width` directly, so naturally, this isn't supported in `twMerge` either.

### Example for a custom color name

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-border: #da373d; /* not reusable, I don't recommend border as a name */
    }
    </style>

    <div class="w-32 h-32 border-2 border-border text-border">Hello World</div>

<!-- end snippet -->

### Example for a custom color name usable only for borders

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* undocumented, expected to be deprecated in the future */
      --border-color-border: #da373d; /* not reusable, I don't recommend border as a name */
    }
    </style>

    <div class="w-32 h-32 border-2 border-border text-border">Hello World</div>

<!-- end snippet -->

### Example of introducing a custom border-width (using a custom utility)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* undocumented, expected to be deprecated in the future */
      --border-color-border: #da373d; /* not reusable, I don't recommend border as a name */
      
      /* new custom namespace by --value(--border-width-*) */
      --border-width-xs: 10px;
      --border-width-sm: 20px;
      --border-width-md: 40px;
    }

    /* new custom utility for border-width */
    @utility border-* {
      border-width: --value(--border-width-*);
    }

    /* new custom utility for border-y-width */
    @utility border-y-* {
      border-top-width: --value(--border-width-*);
      border-bottom-width: --value(--border-width-*);
    }

    /* new custom utility for border-x-width */
    @utility border-x-* {
      border-left-width: --value(--border-width-*);
      border-right-width: --value(--border-width-*);
    }

    /* new custom utility for border-t-width */
    @utility border-t-* {
      border-top-width: --value(--border-width-*);
    }

    /* new custom utility for border-b-width */
    @utility border-b-* {
      border-bottom-width: --value(--border-width-*);
    }

    /* new custom utility for border-l-width */
    @utility border-l-* {
      border-left-width: --value(--border-width-*);
    }

    /* new custom utility for border-r-width */
    @utility border-r-* {
      border-right-width: --value(--border-width-*);
    }
    </style>

    <div class="w-32 h-32 border-x-xs border-y-md border-border text-border">Hello World</div>
    <div class="w-32 h-32 border-x-sm border-y-sm border-red-400 text-border">Hello World</div>
    <div class="w-32 h-32 border-x-md border-y-xs border-red-200 text-border">Hello World</div>

<!-- end snippet -->

In this case, it is the responsibility of Tailwind Merge to ensure the correct order, but your TailwindCSS v4 configuration is at least perfect for the desired result.
