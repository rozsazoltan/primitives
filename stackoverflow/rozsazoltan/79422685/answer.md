# Stack Overflow Question 79422685 — Answers

- Question ID: 79422685
- Question title: How can I implement the darkmode in my project?
- Question URL: https://stackoverflow.com/questions/79422685/how-can-i-implement-the-darkmode-in-my-project
- Question author: Abdul Rehman
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79422789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79422685/how-can-i-implement-the-darkmode-in-my-project/79422789#79422789
- Question author: Abdul Rehman

### Answer Markdown

**Note**: _In v4, an unlimited number of themes and modes can be set using `@custom-variant`. The full documentation can be found here: [**How to use custom color themes (e.g. dark or more) in TailwindCSS v4**](https://stackoverflow.com/a/79499827/15167500)_

There was a similar question recently, but the title referred to changing colors. I'll quote a few examples from there, translated into React. There are multiple approaches.

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs
* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs

It's worth reading if you're curious about the explanation of directives:

* [Change CSS custom property value depending on theme in Tailwind v4](https://stackoverflow.com/a/79386856/15167500)


## Darkmode

Your question primarily relates to dark mode and theme switching. By default, TailwindCSS has a `dark:` directive that adapts to the browser's preferred mode. If the user prefers light mode, `text-red-500` will apply, but if they prefer dark mode, you can use `text-red-500 dark:text-red-950`, where the `dark:` prefixed color will take effect.

* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs
* [Using a data attribute](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="bg-white dark:bg-black text-red-500 dark:text-green-600">
      Check the text color in both your browser's light and dark modes to understand how it works.
    </div>


<!-- end snippet -->

You can also detect the preferred color scheme and set your own default theme for the examples below.

* [With system theme support](https://tailwindcss.com/docs/dark-mode#with-system-theme-support) - TailwindCSS v4 Docs
* [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) - MDN Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    console.log(`I prefer ${isDark ? 'dark' : 'light'} mode`);

<!-- end snippet -->

However, if you're referring to a user-controlled theme switcher, you can implement it as follows.

## Theme Switch

### Use more separate `@theme`

You can create multiple different CSS files and decide which one to import into the project. Here is a CDN example of this, but in a production React project, you would manage this through imports.

* [Compatibility: Explicit context sharing](https://tailwindcss.com/docs/compatibility#explicit-context-sharing) - TailwindCSS v4 Docs

It's similar to how Prime does it: 
* [PrimeVue Theme Change](https://stackoverflow.com/a/76037735/15167500)

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function ThemeToggle() {
      const [theme, setTheme] = useState("light");
      const themeStyle = document.getElementById("theme-style");

      useEffect(() => {
        if (theme === "light") {
          themeStyle.textContent = `
            @theme {
              --color-foreground: hsl(0 0% 8%);
              --color-background: hsl(0 0% 98%);
            }
          `;
        } else if (theme === "dark") {
          themeStyle.textContent = `
            @theme {
              --color-foreground: hsl(0 0% 98%);
              --color-background: hsl(0 0% 3.9%);
            }
          `;
        } else if (theme === "coffee") {
          themeStyle.textContent = `
            @theme {
              --color-foreground: hsl(30 50% 60%);
              --color-background: hsl(30 30% 20%);
            }
          `;
        }
      }, [theme]);

      function toggleTheme() {
        setTheme(prevTheme => {
          if (prevTheme === "light") return "dark";
          if (prevTheme === "dark") return "coffee";
          return "light";
        });
      }

      return (
        <div className="flex flex-col gap-4 m-4">
          <button
            className="px-4 py-2 rounded-lg border bg-background text-foreground cursor-pointer"
            onClick={toggleTheme}
          >
            Toggle light/dark/coffee mode
          </button>
          <p className="bg-background text-foreground p-4 rounded-lg">
            This is a themed paragraph. The theme changes dynamically.
          </p>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<ThemeToggle />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss" id="theme-style"></style>

    <div id="root"></div>



<!-- end snippet -->

### Use more `@custom-variants`

You can create your own variants and define when each should be applied.

- I created a light, dark, and coffee variant. What can use as `light:`, `dark:` and `coffee:`.
- Each variant is applied when used as a class name (`.light`, `.dark`, `.coffee`) or when set as a value in the data-theme attribute.
- In this example, the theme selection is managed by setting the value in the `data-theme` attribute.

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function ThemeToggle() {
      const [theme, setTheme] = useState("light");

      useEffect(() => {
        document.body.setAttribute("data-theme", theme);
      }, [theme]);

      function toggleTheme() {
        setTheme(prevTheme => {
          if (prevTheme === "light") return "dark";
          if (prevTheme === "dark") return "coffee";
          return "light";
        });
      }

      return (
        <div className="flex flex-col gap-4 m-4">
          <button
            className="px-4 py-2 rounded-lg border
              bg-white dark:bg-black coffee:bg-orange-950
              text-black dark:text-white coffee:text-orange-200
              cursor-pointer"
            onClick={toggleTheme}
          >
            Toggle light/dark/coffee mode
          </button>
          <p className="p-4 rounded-lg
              bg-white dark:bg-black coffee:bg-orange-950
              text-black dark:text-white coffee:text-orange-200">
            This is a themed paragraph. The theme changes dynamically.
          </p>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<ThemeToggle />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Detect variant by classname */
    @custom-variant dark (&:where(.dark, .dark *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    /* Detect variant by data-theme attribute */
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @custom-variant coffee (&:where([data-theme=coffee], [data-theme=coffee] *));

    /* You can use either one, both, or another custom solution. If you use both at the same time, both will work, and the stronger CSS specificity will win, determining how the theme will appear. */
    /* https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity */
    </style>

    <div id="root"></div>

<!-- end snippet -->

### Override default variables

> This way, you declare multiple "themes" in a single file, but the dark and coffee themes are not real themes; they are just overrides of the variables under certain conditions. I personally prefer the separate multiple @theme approach, as it prevents unnecessarily loading the light and dark theme content for users who are using the coffee theme.
> 
> I think this is one of the worst choices due to the increase in the product size.

If you still decide on something similar, use `@layer base { ... }` to avoid potential incorrect overrides.

* [Adding custom style: `@layer base` directive](https://tailwindcss.com/docs/adding-custom-styles#adding-base-styles)

<!-- begin snippet: js hide: true console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function ThemeToggle() {
      const [theme, setTheme] = useState("light");

      useEffect(() => {
        document.body.setAttribute("data-theme", theme);
      }, [theme]);

      function toggleTheme() {
        setTheme(prevTheme => {
          if (prevTheme === "light") return "dark";
          if (prevTheme === "dark") return "coffee";
          return "light";
        });
      }

      return (
        <div className="flex flex-col gap-4 m-4">
          <button
            className="px-4 py-2 rounded-lg border bg-background text-foreground cursor-pointer"
            onClick={toggleTheme}
          >
            Toggle{" "}
            <span class="light:font-bold light:underline">light</span>
            /
            <span class="dark:font-bold dark:underline">dark</span>
            /
            <span class="coffee:font-bold coffee:underline">coffee</span>{" "}
            mode
          </button>
          <p className="bg-background text-foreground p-4 rounded-lg">
            This is a themed paragraph. The theme changes dynamically.
          </p>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<ThemeToggle />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant light (&:where([data-theme=light], [data-theme=light] *));
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @custom-variant coffee (&:where([data-theme=coffee], [data-theme=coffee] *));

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

    <div id="root"></div>

<!-- end snippet -->

And you can use the `@variant` directive when referencing light, dark, or coffee, so you don't have to remember the exact theme declaration by heart.

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function ThemeToggle() {
      const [theme, setTheme] = useState("light");

      useEffect(() => {
        document.body.setAttribute("data-theme", theme);
      }, [theme]);

      function toggleTheme() {
        setTheme(prevTheme => {
          if (prevTheme === "light") return "dark";
          if (prevTheme === "dark") return "coffee";
          return "light";
        });
      }

      return (
        <div className="flex flex-col gap-4 m-4">
          <button
            className="px-4 py-2 rounded-lg border bg-background text-foreground cursor-pointer"
            onClick={toggleTheme}
          >
            Toggle{" "}
            <span class="light:font-bold light:underline">light</span>
            /
            <span class="dark:font-bold dark:underline">dark</span>
            /
            <span class="coffee:font-bold coffee:underline">coffee</span>{" "}
            mode
          </button>
          <p className="bg-background text-foreground p-4 rounded-lg">
            This is a themed paragraph. The theme changes dynamically.
          </p>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<ThemeToggle />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant light (&:where([data-theme=light], [data-theme=light] *));
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    @custom-variant coffee (&:where([data-theme=coffee], [data-theme=coffee] *));

    @theme {
      /* default / light */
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

    <div id="root"></div>

<!-- end snippet -->
