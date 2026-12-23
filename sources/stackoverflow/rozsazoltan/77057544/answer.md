# Stack Overflow Question 77057544 — Answers

- Question ID: 77057544
- Question title: How to force light mode for certain elements?
- Question URL: https://stackoverflow.com/questions/77057544/how-to-force-light-mode-for-certain-elements
- Question author: mbaytas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79553440
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77057544/how-to-force-light-mode-for-certain-elements/79553440#79553440
- Question author: mbaytas

### Answer Markdown

### TailwindCSS v4

## `not-dark` variant

> Use the `not-` variant to style an element when a condition is not true.
>
> It's particularly powerful when combined with other pseudo-class variants, for example combining `not-focus:` with `hover:` to only apply hover styles when an element is not focused.

* [`not-` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#not) - TailwindCSS v4 Docs

In your case, it can easily be combined with dark:

```
not-dark:bg-purple-200
```

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    /* changed the behavior of dark: (default: based on prefers-color-scheme) to work based on the presence of the .dark parent class */
    @custom-variant dark (&:where(.dark, .dark *));
    </style>

    <button class="size-20 bg-purple-300 dark:bg-purple-700 dark:text-white">Click Here</button>
    <div class="
      w-50 h-12
      not-dark:bg-purple-200
      dark:bg-purple-900 dark:text-white
    ">
      Lorem Ipsum
    </div>

    <div class="hidden not-dark:block">** Light Mode **</div>
    <div class="hidden dark:block">** Dark Mode **</div>

<!-- end snippet -->

To customize variables, just use the `@variant`, like this:

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

```css
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-pink: #8e0d7a; /* can declare dark color by default */
}

@layer theme {
  :root, :host {
    @variant not-dark {
      --color-pink: #eb6bd8; /* can rewrite when :not(dark...) */
    }
  }
}
```

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));

    @theme {
      --color-pink: #8e0d7a; /* can declare dark color by default */
    }

    @layer theme {
      :root, :host {
        @variant not-dark {
          --color-pink: #eb6bd8; /* can rewrite when :not(dark...) */
        }
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="
      w-50 h-12
      not-dark:bg-purple-200
      dark:bg-purple-900 dark:text-white
    ">
      Lorem Ipsum
    </div>

    <div class="hidden not-dark:block">** Light Mode **</div>
    <div class="hidden dark:block">** Dark Mode **</div>

<!-- end snippet -->

## `light` variant

Or you can declare a custom variant, e.g., named `light`, which will work similarly to the current `not-dark` variant.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [TailwindCSS: How to do a light mode only modification?](https://stackoverflow.com/a/79434267/15167500) - StackOverflow

```css
@custom-variant light (&:where(:not(.dark, .dark *)));
```

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant light (&:where(:not(.dark, .dark *)));
    </style>

    <button class="size-20 bg-purple-300 dark:bg-purple-700 dark:text-white">Click Here</button>
    <div class="
      w-50 h-12
      not-dark:bg-purple-200
      dark:bg-purple-900 dark:text-white
    ">
      Lorem Ipsum
    </div>

    <div class="hidden light:block">** Light Mode **</div>
    <div class="hidden dark:block">** Dark Mode **</div>

<!-- end snippet -->

To customize variables, just use the `@variant`, like this:

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs

```css
@custom-variant dark (&:where(.dark, .dark *));
@custom-variant light (&:where(:not(.dark, .dark *)));

@theme {
  --color-pink: #8e0d7a; /* can declare dark color by default */
}

@layer theme {
  :root, :host {
    @variant light {
      --color-pink: #eb6bd8; /* can rewrite when light */
    }
  }
}
```

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant light (&:where(:not(.dark, .dark *)));

    @theme {
      --color-pink: #8e0d7a; /* can declare dark color by default */
    }

    @layer theme {
      :root, :host {
        @variant light {
          --color-pink: #eb6bd8; /* can rewrite when light */
        }
      }
    }
    </style>

    <button class="size-20 bg-pink dark:text-white">Click Here</button>
    <div class="
      w-50 h-12
      not-dark:bg-purple-200
      dark:bg-purple-900 dark:text-white
    ">
      Lorem Ipsum
    </div>

    <div class="hidden not-dark:block">** Light Mode **</div>
    <div class="hidden dark:block">** Dark Mode **</div>

<!-- end snippet -->
