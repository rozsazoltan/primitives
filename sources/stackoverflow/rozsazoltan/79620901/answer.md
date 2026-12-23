# Stack Overflow Question 79620901 — Answers

- Question ID: 79620901
- Question title: Dynamic custom color themes
- Question URL: https://stackoverflow.com/questions/79620901/dynamic-custom-color-themes
- Question author: Ifedi Okonkwo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79620985
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79620901/dynamic-custom-color-themes/79620985#79620985
- Question author: Ifedi Okonkwo

### Answer Markdown

First and foremost, you need to declare the color for TailwindCSS in the `@theme`, regardless of where it will be used. Once that's done, in some cases you can override the color.

```css
/* declare primary-50 ... primary-900 etc. */
@theme {
  --color-primary-50: #111;
  --color-primary-900: #999;
} 
```

After that, you can override the colors inside the `@layer theme` like this:

```css
/* overwrite default primary values */
@layer theme {
  [data-theme="blue"] {
    --color-primary-50: #f1f9ff;
    --color-primary-900: #3f88c4;
  }

  [data-theme="green"] {
    --color-primary-50: #f6faf3;
    --color-primary-900: #1d843b;
  }
}
```

Example with global variables:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    :root {
      --default-primary-50: #d8ade5;
      --default-primary-900: #ae1fde;
      --blue-primary-50: #f1f9ff;
      --blue-primary-900: #3f88c4;
      --green-primary-50: #f6faf3;
      --green-primary-900: #1d843b;
    }

    @theme {
      --color-primary-50: var(--default-primary-50);
      --color-primary-900: var(--default-primary-900);
    }

    @layer theme {
      [data-theme="blue"] {
        --color-primary-50: var(--blue-primary-50);
        --color-primary-900: var(--blue-primary-900);
      }

      [data-theme="green"] {
        --color-primary-50: var(--green-primary-50);
        --color-primary-900: var(--green-primary-900);
      }
    }

    button {
      @apply px-2 py-1 mx-2 bg-blue-300 text-blue-900 rounded-md;
    }
    </style>

    <button onclick="document.body.removeAttribute('data-theme')">Reset to Default</button>
    <button onclick="document.body.setAttribute('data-theme', 'blue')">Blue Theme</button>
    <button onclick="document.body.setAttribute('data-theme', 'green')">Green Theme</button>

    <div class="mt-4 p-4 bg-primary-50 text-primary-900 font-bold">
      Hello World
    </div>

<!-- end snippet -->

I worked with three themes: default (when there is no data-theme), and blue and green (when the corresponding data-theme is set).

You can optionally declare custom variants for the data-themes:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant blue (&:where([data-theme=blue], [data-theme=blue] *));
    @custom-variant green (&:where([data-theme=green], [data-theme=green] *));

    :root {
      --default-primary-50: #d8ade5;
      --default-primary-900: #ae1fde;
      --blue-primary-50: #f1f9ff;
      --blue-primary-900: #3f88c4;
      --green-primary-50: #f6faf3;
      --green-primary-900: #1d843b;
    }

    @theme {
      --color-primary-50: var(--default-primary-50);
      --color-primary-900: var(--default-primary-900);
    }

    @layer theme {
      [data-theme="blue"] {
        --color-primary-50: var(--blue-primary-50);
        --color-primary-900: var(--blue-primary-900);
      }

      [data-theme="green"] {
        --color-primary-50: var(--green-primary-50);
        --color-primary-900: var(--green-primary-900);
      }
    }

    button {
      @apply px-2 py-1 mx-2 bg-blue-300 text-blue-900 rounded-md;
    }
    </style>

    <button onclick="document.body.removeAttribute('data-theme')">Reset to Default</button>
    <button onclick="document.body.setAttribute('data-theme', 'blue')">Blue Theme</button>
    <button onclick="document.body.setAttribute('data-theme', 'green')">Green Theme</button>

    <div class="
      mt-4 p-4 font-bold
      bg-primary-50 text-primary-900
      green:bg-primary-900 green:text-primary-50
    ">
      Hello World
    </div>

<!-- end snippet -->

And just as a fun fact, you can also use `@custom-variants` together with `@variant`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant blue (&:where([data-theme=blue], [data-theme=blue] *));
    @custom-variant green (&:where([data-theme=green], [data-theme=green] *));

    @theme {
      --color-primary-50: #d8ade5;
      --color-primary-900: #ae1fde;
    }

    @layer theme { 
      :root, :host {
        @variant blue {
          --color-primary-50: #f1f9ff;
          --color-primary-900: #3f88c4;
        }

        @variant green {
          --color-primary-50: #f6faf3;
          --color-primary-900: #1d843b;
        }
      }
    }

    button {
      @apply px-2 py-1 mx-2 bg-blue-300 text-blue-900 rounded-md;
    }
    </style>

    <button onclick="document.body.removeAttribute('data-theme')">Reset to Default</button>
    <button onclick="document.body.setAttribute('data-theme', 'blue')">Blue Theme</button>
    <button onclick="document.body.setAttribute('data-theme', 'green')">Green Theme</button>

    <div class="
      mt-4 p-4 font-bold
      bg-primary-50 text-primary-900
      blue:uppercase
      green:lowercase
      green:bg-primary-900 green:text-primary-50
    ">
      Hello World
    </div>

<!-- end snippet -->

And if you need access to the blue, green, and default colors without having a theme selected:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant blue (&:where([data-theme=blue], [data-theme=blue] *));
    @custom-variant green (&:where([data-theme=green], [data-theme=green] *));

    @theme {
      --color-default-primary-50: #d8ade5;
      --color-default-primary-900: #ae1fde;
      --color-blue-primary-50: #f1f9ff;
      --color-blue-primary-900: #3f88c4;
      --color-green-primary-50: #f6faf3;
      --color-green-primary-900: #1d843b;
      
      --color-primary-50: var(--color-default-primary-50);
      --color-primary-900: var(--color-default-primary-900);
    }

    @layer theme {
      [data-theme="blue"] {
        --color-primary-50: var(--color-blue-primary-50);
        --color-primary-900: var(--color-blue-primary-900);
      }

      [data-theme="green"] {
        --color-primary-50: var(--color-green-primary-50);
        --color-primary-900: var(--color-green-primary-900);
      }
    }

    button {
      @apply px-2 py-1 mx-2 bg-blue-300 text-blue-900 rounded-md;
    }
    </style>

    <button onclick="document.body.removeAttribute('data-theme')">Reset to Default</button>
    <button onclick="document.body.setAttribute('data-theme', 'blue')">Blue Theme</button>
    <button onclick="document.body.setAttribute('data-theme', 'green')">Green Theme</button>

    <div class="
      mt-4 p-4 font-bold
      bg-primary-50 text-primary-900
      green:bg-primary-900 green:text-primary-50
    ">
      Hello World by current theme
    </div>

    <div class="
      mt-4 p-4 font-bold
      bg-default-primary-50 text-default-primary-900
    ">
      Only Default
    </div>

    <div class="
      mt-4 p-4 font-bold
      bg-blue-primary-50 text-blue-primary-900
    ">
      Only Blue
    </div>

    <div class="
      mt-4 p-4 font-bold
      bg-green-primary-50 text-green-primary-900
    ">
      Only Green
    </div>

<!-- end snippet -->
