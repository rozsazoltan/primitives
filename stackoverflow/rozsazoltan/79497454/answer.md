# Stack Overflow Question 79497454 — Answers

- Question ID: 79497454
- Question title: Utility specificity changes in v4
- Question URL: https://stackoverflow.com/questions/79497454/utility-specificity-changes-in-v4
- Question author: marko kraljevic
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79497819
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79497454/utility-specificity-changes-in-v4/79497819#79497819
- Question author: marko kraljevic

### Answer Markdown

I think you can safely continue using the native CSS syntax if the order is important.

### TailwindCSS v4 Example by `@utility` directive (not a expected result)

Well, `@utility` is typically designed to modify 1-2 CSS parameters. If two different `@utility` modify the same CSS property, that is an incorrect use case and will naturally lead to unexpected results. There are no plans to establish specificity between `@utility`, as that is not their purpose. To create two native CSS classes, use native CSS syntax and define their priority accordingly.

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --color-links: blue;
      --color-links-hover: green;
      --color-headings: red;
    }

    @utility link-default {
      @apply text-links no-underline;
    }

    @utility link-nav {
      /* here, specificity fails, text-headings */
      @apply text-headings whitespace-nowrap underline-offset-4 text-lg;
      @apply hover:text-links-hover;
      @apply focus:text-links-hover focus:underline;
      @apply active:text-links-hover;
    }

    </style>

    <a href="#" class="link-default">Default Link (text-links color)</a>
    <a href="#" class="link-nav">Navigation Link (text-headings color)</a>

    <!--
      Incorrect use case, the TailwindCSS compiler will greet you with the following warning:
      'link-default' applies the same CSS properties as 'link-nav'. (cssConflict)
    -->
    <a href="#" class="link-default link-nav">Default AND Nav Link (text-links color - not working, read a HTML comment for cssConflict warning)</a>

<!-- end snippet -->

### TailwindCSS v4 Example by native CSS syntax (Working)

The `@utility` directive simply helps write less code:
```css
@utility custom {
  ...
}
```

is a shorthand for:
```css
@layer utilities {
  .custom {
    ...
  }
}
```

However, `@utility` was typically created for dynamically defining individual CSS properties. Therefore, it should not be used for complete rules. Just use native CSS syntax:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --color-links: blue;
      --color-links-hover: green;
      --color-headings: red;
    }

    @layer components {
      /* text-links is default color */
      .link-default {
        @apply text-links no-underline;
      }

      /* text-headings color wins, because link-nav class is defined after */
      .link-nav {
        @apply text-headings whitespace-nowrap underline-offset-4 text-lg;
        @apply hover:text-links-hover;
        @apply focus:text-links-hover focus:underline;
        @apply active:text-links-hover;
      }
    }
    </style>

    <a href="#" class="link-default">Default Link (text-links color)</a>
    <a href="#" class="link-nav">Navigation Link (text-headings color)</a>
    <a href="#" class="link-default link-nav">Default AND Nav Link (text-headings color - working)</a>

<!-- end snippet -->

### TailwindCSS v3 Example (Working)

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'links': 'blue',
            'links-hover': 'green',
            'headings': 'red',
          }
        },
      },
      plugins: [],
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    @tailwind base;
    @tailwind components;
    @tailwind utilities;

    @layer components {
      /* text-links is default color */
      .link-default {
        @apply text-links no-underline;
      }

      /* text-headings color wins, because link-nav class is defined after */
      .link-nav {
        @apply text-headings whitespace-nowrap underline-offset-4 text-lg;
        @apply hover:text-links-hover;
        @apply focus:text-links-hover focus:underline;
        @apply active:text-links-hover;
      }
    }
    </style>

    <a href="#" class="link-default">Default Link (text-links color)</a>
    <a href="#" class="link-nav">Navigation Link (text-headings color)</a>
    <a href="#" class="link-default link-nav">Default AND Nav Link (text-headings color - working)</a>

<!-- end snippet -->
