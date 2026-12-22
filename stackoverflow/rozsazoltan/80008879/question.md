# Stack Overflow Question 80008879

- Question ID: 80008879
- Title: How to combine dynamic color themes with dark mode in Tailwind CSS v4 using CSS variables?
- URL: https://stackoverflow.com/questions/80008879/how-to-combine-dynamic-color-themes-with-dark-mode-in-tailwind-css-v4-using-css
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using Tailwind CSS v4 and want semantic utility classes like `bg-primary` and `text-secondary` to automatically adapt to both:

- **Custom color themes** (e.g. default, rose, forest), as discussed in [Dynamic custom color themes](https://stackoverflow.com/questions/79620901/dynamic-custom-color-themes/79620985#79620985).

- **Light/dark modes**, as discussed in [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/questions/79499818/how-to-use-custom-color-themes-in-tailwindcss-v4/79499827#79499827).

Both should work together, including within nested elements, without requiring `dark:bg-primary` or other theme-specific utility variants.

How can I achieve this using regular CSS variables instead of declaring every color with `@theme`, while still using `@theme inline` to register semantic utilities like `bg-primary` and `text-secondary`?

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @custom-variant dark (&:where(.dark, .dark *));

    /* Define colors */
    @theme {
      --color-blue: oklch(88.2% 0.059 254.128);
      --color-sky: oklch(68.5% 0.169 237.323);
      --color-pink: #eb6bd8;
      --color-purple: var(--color-purple-900);
      --color-green: oklch(52.7% 0.154 150.069);
    }

    /* Override colors for each variant (e.g. for dark:...) */
    @layer theme {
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
      /* Default theme */
      * {
        --theme-primary: var(--color-blue);
        --theme-secondary: var(--color-sky);
      }
      
      /* Rose theme */
      [data-theme="rose"], [data-theme="rose"] * {
        --theme-primary: var(--color-pink);
        --theme-secondary: var(--color-purple);
      }

      /* Forest theme */
      [data-theme="forest"], [data-theme="forest"] * {
        --theme-primary: var(--color-green);
        --theme-secondary: var(--color-green-200); /* fixed color without dark alternative */
      }
    }
    </style>

    <div class="bg-purple text-blue mb-4">Now Tailwind is unnecessarily scanning for color utility classes that I don't need.</div>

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

My goal is to define colors for semantic utilities like `bg-*`, `text-*`, `border-*`, etc., without registering the underlying colors in Tailwind CSS. This way, when typing `bg-` in VS Code, IntelliSense would only suggest semantic utilities like `bg-primary` and `bg-secondary`, rather than also suggesting `bg-blue`, `bg-custom`, and other underlying color names.

I assume this could also improve Tailwind CSS compilation performance, since it wouldn't need to consider generating utility classes for colors that are only used internally by my semantic variables.
