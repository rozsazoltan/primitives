# Stack Overflow Question 79519717 — Answers

- Question ID: 79519717
- Question title: Daisy ui dynamic(come from api) theme color not working
- Question URL: https://stackoverflow.com/questions/79519717/daisy-ui-dynamiccome-from-api-theme-color-not-working
- Question author: Md Rasel Mahmud
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79519862
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79519717/daisy-ui-dynamiccome-from-api-theme-color-not-working/79519862#79519862
- Question author: Md Rasel Mahmud

### Answer Markdown

### TailwindCSS v3

Problem reproduction:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: "var(--primary-color)",
            secondary: "var(--secondary-color)",
            // ...
          },
        },
      },
    };

<!-- language: lang-css -->

    :root {
      --primary-color: #000;
      --secondary-color: #1F85DE;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex">
      <div class="w-16 h-16 bg-primary"></div>
      <div class="w-16 h-16 bg-primary/50">Why?</div>

      <div class="w-16 h-16 bg-secondary"></div>
      <div class="w-16 h-16 bg-secondary/50">Why?</div>
    </div>

<!-- end snippet -->

This is due to your color declaration. You specify the colors in HEX, but TailwindCSS requires them in HSL or RGB format.

```
rgb(var(--rgb-color-variable) / <alpha-value>)
```

* [Customizing Colors: Using CSS variables](https://v3.tailwindcss.com/docs/customizing-colors#using-css-variables) - TailwindCSS v3 Docs

To generate an HSL or RGB color from a HEX value, you need to use the CSS `color-mix()` function.

* [`color-mix()` function](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix) - MDN Docs

```
color-mix(in srgb, var(--hex-color-variable) calc(100% * <alpha-value>), transparent)
```

```js
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "color-mix(in srgb, var(--primary-color) calc(100% * <alpha-value>), transparent)",
        secondary: "color-mix(in srgb, var(--secondary-color) calc(100% * <alpha-value>), transparent)",
        accent: "color-mix(in srgb, var(--accent-color) calc(100% * <alpha-value>), transparent)",
        success: "color-mix(in srgb, var(--success-color) calc(100% * <alpha-value>), transparent)",
        error: "color-mix(in srgb, var(--error-color) calc(100% * <alpha-value>), transparent)",
        light: "color-mix(in srgb, var(--light-color) calc(100% * <alpha-value>), transparent)",
        base100: "color-mix(in srgb, var(--base-100) calc(100% * <alpha-value>), transparent)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("daisyui")],
};
```

Wongjn is a master of the TailwindCSS; see more from TailwindCSS's color declaration:

* [Opacity Issues with Dynamic Colors in TailwindCSS](https://stackoverflow.com/a/78938004/15167500) - StackOverflow

Successfully working code snippets:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: "color-mix(in srgb, var(--primary-color) calc(100% * <alpha-value>), transparent)",
            secondary: "color-mix(in srgb, var(--secondary-color) calc(100% * <alpha-value>), transparent)",
            // ...
          },
        },
      },
    };

<!-- language: lang-css -->

    :root {
      --primary-color: #000;
      --secondary-color: #1F85DE;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex">
      <div class="w-16 h-16 bg-primary"></div>
      <div class="w-16 h-16 bg-primary/50"></div>

      <div class="w-16 h-16 bg-secondary"></div>
      <div class="w-16 h-16 bg-secondary/50"></div>
    </div>

<!-- end snippet -->

Without a lot's of code duplication:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const hexColors = {
      primary: 'primary-color',
      secondary: 'secondary-color',
      accent: 'accent-color',
      success: 'success-color',
      error: 'error-color',
      light: 'light-color',
      base: 'base-100',
    };

    const colorMix = (colorVar) => {
      return `color-mix(in srgb, var(--${colorVar}) calc(100% * <alpha-value>), transparent)`;
    };

    /** @type {import('tailwindcss').Config} */
    tailwind.config = {
      theme: {
        extend: {
          colors: Object.fromEntries(
            Object.entries(hexColors).map(([key, varName]) => [
              key, 
              colorMix(varName)
            ]),
          ),
        },
      },
      plugins: [],
    };

<!-- language: lang-css -->

    :root {
      --primary-color: #000;
      --secondary-color: #1F85DE;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="flex">
      <div class="w-16 h-16 bg-primary"></div>
      <div class="w-16 h-16 bg-primary/50"></div>

      <div class="w-16 h-16 bg-secondary"></div>
      <div class="w-16 h-16 bg-secondary/50"></div>
    </div>

<!-- end snippet -->

### TailwindCSS v4

From v4 onwards, this issue is resolved in the CSS-first configuration, as it now performs automatically what you had to do manually in v3. It looks like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :root {
      --primary-color: #000;
      --secondary-color: #1F85DE;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-primary: var(--primary-color);
      --color-secondary: var(--secondary-color);
      /* ... */
    }
    </style>

    <div class="flex">
      <div class="w-16 h-16 bg-primary"></div>
      <div class="w-16 h-16 bg-primary/50"></div>

      <div class="w-16 h-16 bg-secondary"></div>
      <div class="w-16 h-16 bg-secondary/50"></div>
    </div>

<!-- end snippet -->
