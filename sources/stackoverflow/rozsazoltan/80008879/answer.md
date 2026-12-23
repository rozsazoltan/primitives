# Stack Overflow Question 80008879 — Answers

- Question ID: 80008879
- Question title: How to combine dynamic color themes with dark mode in Tailwind CSS v4 using CSS variables?
- Question URL: https://stackoverflow.com/questions/80008879/how-to-combine-dynamic-color-themes-with-dark-mode-in-tailwind-css-v4-using-css
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80008880
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/80008879/how-to-combine-dynamic-color-themes-with-dark-mode-in-tailwind-css-v4-using-css/80008880#80008880
- Question author: rozsazoltan

### Answer Markdown

Colors declared in `@theme` are automatically registered by Tailwind CSS v4 as available color utilities. For example, `bg-purple` and `text-blue` would also work with your declarations.

If you don't want that, simply avoid defining them with the `--color-*` prefix inside `@theme`. Instead, declare them as regular CSS variables.

For consistency, I'd recommend placing them inside `@layer theme` under `:root, :host`. Since they're no longer declared in `@theme`, Tailwind CSS won't automatically register them as color utilities.

One additional note: _Although you used `[data-theme="forest"], [data-theme="forest"] *` (specificity: `0-1-0`) in your question, I'd recommend using `&:where([data-theme="forest"], [data-theme="forest"] *)` (specificity: `0-0-0`) inside the `*` rule instead. This keeps specificity low and makes the styles easier to override._

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant dark (&:where(.dark, .dark *));

    /* Define colors */
    @layer theme {
      :root, :host {
        --color-blue: oklch(88.2% 0.059 254.128);
        --color-sky: oklch(68.5% 0.169 237.323);
        --color-pink: #eb6bd8;
        --color-purple: var(--color-purple-900);
        --color-green: oklch(52.7% 0.154 150.069);
      }
      
      /* Override colors for each variant (e.g. for dark:...) */
      * {
        @variant dark {
          --color-blue: oklch(54.6% 0.245 262.881);
          --color-sky: oklch(90.1% 0.058 230.902);
          --color-pink: #8e0d7a;
          --color-purple: var(--color-purple-200);
          --color-green: oklch(26.6% 0.065 152.934);
        }
      }
    }

    /* Define themes */
    @theme inline {
      --color-primary: var(--theme-primary);
      --color-secondary: var(--theme-secondary);
    }

    /* Define colors of themes for each theme */
    @layer theme {
      * {
        /* Default theme */
        --theme-primary: var(--color-blue);
        --theme-secondary: var(--color-sky);
        
        /* Rose theme */
        &:where([data-theme="rose"], [data-theme="rose"] *) {
          --theme-primary: var(--color-pink);
          --theme-secondary: var(--color-purple);
        }

        /* Forest theme */
        &:where([data-theme="forest"], [data-theme="forest"] *) {
          --theme-primary: var(--color-green);
          --theme-secondary: var(--color-green-200); /* fixed color without dark alternative */
        }
      }
    }
    </style>

    <div class="bg-purple text-blue mb-4">As you can see, bg-purple and text-blue no longer work.</div>

    <div class="flex gap-x-2">
      <div>
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="rose">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="forest">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

And since you don't need them as standalone Tailwind colors, there's no reason to keep the `--color-*` prefix either. You can name the variables however you like:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant dark (&:where(.dark, .dark *));

    /* Define colors */
    @layer theme {
      :root, :host {
        --blue: oklch(88.2% 0.059 254.128);
        --sky: oklch(68.5% 0.169 237.323);
        --pink: #eb6bd8;
        --purple: var(--color-purple-900);
        --green: oklch(52.7% 0.154 150.069);
      }
      
      /* Override colors for each variant (e.g. for dark:...) */
      * {
        @variant dark {
          --blue: oklch(54.6% 0.245 262.881);
          --sky: oklch(90.1% 0.058 230.902);
          --pink: #8e0d7a;
          --purple: var(--color-purple-200);
          --green: oklch(26.6% 0.065 152.934);
        }
      }
    }

    /* Define themes */
    @theme inline {
      --color-primary: var(--primary);
      --color-secondary: var(--secondary);
    }

    /* Define colors of themes for each theme */
    @layer theme {
      * {
        /* Default theme */
        --primary: var(--blue);
        --secondary: var(--sky);
        
        /* Rose theme */
        &:where([data-theme="rose"], [data-theme="rose"] *) {
          --primary: var(--pink);
          --secondary: var(--purple);
        }

        /* Forest theme */
        &:where([data-theme="forest"], [data-theme="forest"] *) {
          --primary: var(--green);
          --secondary: var(--color-green-200); /* fixed color without dark alternative */
        }
      }
    }
    </style>

    <div class="bg-purple text-blue mb-4">As you can see, bg-purple and text-blue no longer work.</div>

    <div class="flex gap-x-2">
      <div>
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="rose">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="forest">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

If you load your colors from an external CSS file that isn't processed by Tailwind CSS, the @variant directive won't work. Instead, you'll need to use the selector that defines your dark variant directly in your CSS.

_Note that Tailwind CSS directives will still work if you import the external CSS file into a CSS file processed by Tailwind. However, if you load the file separately, for example through a JavaScript import or a standalone <style> tag outside Tailwind's processing pipeline, Tailwind CSS won't process it._

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* Define colors */
    @layer theme {
      :root, :host {
        --blue: oklch(88.2% 0.059 254.128);
        --sky: oklch(68.5% 0.169 237.323);
        --pink: #eb6bd8;
        --purple: var(--color-purple-900);
        --green: oklch(52.7% 0.154 150.069);
      }
      
      /* Override colors for each variant (e.g. for dark:...) */
      * {
        /* Should use &:where(.dark, .dark *) instead of @variant dark if it's external CSS what doen't include to your main CSS entrypoint */
        &:where(.dark, .dark *) {
          --blue: oklch(54.6% 0.245 262.881);
          --sky: oklch(90.1% 0.058 230.902);
          --pink: #8e0d7a;
          --purple: var(--color-purple-200);
          --green: oklch(26.6% 0.065 152.934);
        }
      }
    }

    /* Define colors of themes for each theme */
    @layer theme {
      * {
        /* Default theme */
        --primary: var(--blue);
        --secondary: var(--sky);
        
        /* Rose theme */
        &:where([data-theme="rose"], [data-theme="rose"] *) {
          --primary: var(--pink);
          --secondary: var(--purple);
        }

        /* Forest theme */
        &:where([data-theme="forest"], [data-theme="forest"] *) {
          --primary: var(--green);
          --secondary: var(--color-green-200); /* fixed color without dark alternative */
        }
      }
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant dark (&:where(.dark, .dark *));

    /* Define themes */
    @theme inline {
      --color-primary: var(--primary);
      --color-secondary: var(--secondary);
    }
    </style>

    <div class="bg-purple text-blue mb-4">As you can see, bg-purple and text-blue no longer work.</div>

    <div class="flex gap-x-2">
      <div>
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="rose">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>

      <div data-theme="forest">
        <div>
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Default</button>
        </div>

        <div class="dark">
          <button class="h-20 w-50 bg-primary text-secondary">Hello World Dark</button>
        </div>
      </div>
    </div>

<!-- end snippet -->
