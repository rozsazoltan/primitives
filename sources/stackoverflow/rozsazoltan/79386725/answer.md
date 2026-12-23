# Stack Overflow Question 79386725 — Answers

- Question ID: 79386725
- Question title: How `@variant dark` can be combined with `@theme` in a CSS-first configuration to override dark mode colors
- Question URL: https://stackoverflow.com/questions/79386725/how-variant-dark-can-be-combined-with-theme-in-a-css-first-configuration-t
- Question author: Jaime02
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79386856
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79386725/how-variant-dark-can-be-combined-with-theme-in-a-css-first-configuration-t/79386856#79386856
- Question author: Jaime02

### Answer Markdown

First of all, `@theme` is only needed once globally. After that, `@theme` provides global CSS variables that you can override:

**input.css** (WARNING: this is still invalid CSS, but the explanation of the example continues)
```css
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-foreground: 0 0% 8%;
  --color-background: 0 0% 98%;
}

@variant dark {
  --color-foreground: 0 0% 98%;
  --color-background: 0 0% 3.9%;
}
```

A CSS selector replaces `@variant dark`; in our case, the compiled CSS looks like this:

**Generated CSS**
```css
:root, :host {
  --color-foreground: 0 0% 8%;
  --color-background: 0 0% 98%;
}

&:where(.dark, .dark *) {
  --color-foreground: 0 0% 98%;
  --color-background: 0 0% 3.9%;
}
```

It's clear that the CSS selector is invalid because the `&` requires a parent declaration, for example like this:

**input.css** (Valid, usable example)
```css
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-foreground: 0 0% 8%;
  --color-background: 0 0% 98%;
}

:root, :host {
  @variant dark {
    --color-foreground: 0 0% 98%;
    --color-background: 0 0% 3.9%;
  }
}
```

**Generated CSS**
```css
:root, :host {
  --color-foreground: 0 0% 8%;
  --color-background: 0 0% 98%;

  &:where(.dark, .dark *) {
    --color-foreground: 0 0% 98%;
    --color-background: 0 0% 3.9%;
  }
}
```

References:
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [How can I safely introduce the use of `light-dark()` without increasing the minimum browser version requirement?](https://stackoverflow.com/q/79739829/15167500)

### Example for more themes

* [How to use custom color themes (e.g. dark or more) in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

It's always necessary to declare the colors in `@theme`, and then you can override them with CSS using the appropriate selectors for a specific theme.

For a more consistent declaration, I always recommend using `@layer theme`, but it's not mandatory. However, in that case, unlayered CSS will always have higher specificity than any layer.

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let currentTheme;
    const body = document.body;

    function setLightTheme() {
      body.setAttribute('data-theme', 'light'); // not declared in style thats default
      currentTheme = 'light';
    }

    function setDarkTheme() {
      body.setAttribute('data-theme', 'dark');
      currentTheme = 'dark';
    }

    function setCoffeeTheme() {
      body.setAttribute('data-theme', 'coffee');
      currentTheme = 'coffee';
    }

    function toggleTheme() {
      if (currentTheme === 'light') {
        setDarkTheme(); // Switch to dark theme
      } else if (currentTheme === 'dark') {
        setCoffeeTheme(); // Switch to coffee theme
      } else {
        setLightTheme(); // Switch to light theme
      }
    }

    // This way, we can set themes based on custom parameters. For example, you can take into account the browser's preferred light/dark mode, the favorite theme saved by a logged-in user, etc.
    setLightTheme(); // Set light theme first time

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss" id="theme-style">
    @theme {
      --color-foreground: hsl(0 0% 8%);
      --color-background: hsl(0 0% 98%);
    }
    @layer theme {
      [data-theme='dark'] {
        --color-foreground: hsl(0 0% 98%);
        --color-background: hsl(0 0% 3.9%);
      }
      [data-theme='coffee'] {
        --color-foreground: hsl(30 50% 60%);
        --color-background: hsl(30 30% 20%);
      }
    }
    </style>

    <div class="flex flex-col gap-4 m-4">
      <button
        class="px-4 py-2 rounded-lg border bg-background text-foreground cursor-pointer"
        onclick="toggleTheme()"
      >
        Toggle light/dark/coffee mode
      </button>
      <p class="bg-background text-foreground p-4 rounded-lg">
        This is a themed paragraph. The theme changes dynamically.
      </p>
    </div>

<!-- end snippet -->

And with `@variant` instead of CSS selectors:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let currentTheme;
    const body = document.body;

    function setLightTheme() {
      body.setAttribute('data-theme', 'light'); // not declared in style thats default
      currentTheme = 'light';
    }

    function setDarkTheme() {
      body.setAttribute('data-theme', 'dark');
      currentTheme = 'dark';
    }

    function setCoffeeTheme() {
      body.setAttribute('data-theme', 'coffee');
      currentTheme = 'coffee';
    }

    function toggleTheme() {
      if (currentTheme === 'light') {
        setDarkTheme(); // Switch to dark theme
      } else if (currentTheme === 'dark') {
        setCoffeeTheme(); // Switch to coffee theme
      } else {
        setLightTheme(); // Switch to light theme
      }
    }

    // This way, we can set themes based on custom parameters. For example, you can take into account the browser's preferred light/dark mode, the favorite theme saved by a logged-in user, etc.
    setLightTheme(); // Set light theme first time

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss" id="theme-style">
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @custom-variant coffee (&:where([data-theme=coffee], [data-theme=coffee] *));

    @theme {
      --color-foreground: hsl(0 0% 8%);
      --color-background: hsl(0 0% 98%);
    }
    @layer theme {
      * {
        @variant dark {
          --color-foreground: hsl(0 0% 98%);
          --color-background: hsl(0 0% 3.9%);
        }
        @variant coffee {
          --color-foreground: hsl(30 50% 60%);
          --color-background: hsl(30 30% 20%);
        }
      }
    }
    </style>

    <div class="flex flex-col gap-4 m-4">
      <button
        class="px-4 py-2 rounded-lg border bg-background text-foreground cursor-pointer"
        onclick="toggleTheme()"
      >
        Toggle light/dark/coffee mode
      </button>
      <p class="bg-background text-foreground p-4 rounded-lg">
        This is a themed paragraph. The theme changes dynamically.
      </p>
    </div>

<!-- end snippet -->
