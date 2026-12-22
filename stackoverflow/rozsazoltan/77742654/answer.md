# Stack Overflow Question 77742654 — Answers

- Question ID: 77742654
- Question title: TailwindCSS: How to do a light mode only modification?
- Question URL: https://stackoverflow.com/questions/77742654/tailwindcss-how-to-do-a-light-mode-only-modification
- Question author: J. Hesters
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79434267
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77742654/tailwindcss-how-to-do-a-light-mode-only-modification/79434267#79434267
- Question author: J. Hesters

### Answer Markdown

**TLDR**: _In this case, the default classes (without `light` and `dark` variants) should be considered dark mode styles. The `light:` variant would only apply when deviating from the dark theme. This principle is implemented in my solution: instead of `bg-red-300 dark:bg-red-800`, use `bg-red-800 light:bg-red-300`._

In the default behavior of TailwindCSS, it makes the developer write the light mode, which can then be customized for different options, such as dark mode. For example:

```
bg-white dark:bg-black coffee:bg-orange-800
```

In order to answer the question, we simply need to reverse the steps taken in the documentation. Let's assume that by default, we create the dark mode, and we will then create our `light:` variant, which will allow us to override the dark mode settings if we wish:

```
bg-black light:bg-white coffee:bg-orange-800
```

* [Dark Mode](https://tailwindcss.com/docs/dark-mode) - TailwindCSS v4 Docs

If you still want to deviate from this, you can use [@AleciaVogel's answer for v3](https://stackoverflow.com/a/78715885/15167500) or [@GustavoMello's answer for v4](https://stackoverflow.com/a/79433774/15167500).

The equivalent of the [`addVariant` function](https://v3.tailwindcss.com/docs/plugins#adding-variants) mentioned in v3 will be the [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) in the v4 CSS-first configuration.

Gustavo's answer is somewhat incomplete, as it doesn't address the user's preferred color scheme. To complement this, I will finish with a live example with `@custom-variant` and `@media prefers-color-scheme`:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [`prefers-color-scheme`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme) - MDN Docs
* [Using `prefers-color-scheme` by default for dark mode](https://tailwindcss.com/docs/hover-focus-and-other-states#prefers-color-scheme) - TailwindCSS v4 Docs
* [Toggling dark mode manually](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const prefersLightScheme = window.matchMedia('(prefers-color-scheme: light)').matches;
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (prefersLightScheme) {
      console.log("> The user prefers a LIGHT color scheme.");
    } else if (prefersDarkScheme) {
      console.log("> The user prefers a DARK color scheme.");
    } else {
      console.log("> The user has no preference for a color scheme.");
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant light (@media (prefers-color-scheme: light));
    </style>

    <div class="w-72 h-32 text-gray-500 border-2 bg-black light:bg-white">
      ...
    </div>

<!-- end snippet -->

Also providing support for multiple themes. Following the mindset of the question, our default theme is `dark`, so we consider the classes without a variant as `dark`. The `light` class should therefore be applied when it is either `.light` or `data-theme="light"`. Additionally, I am attaching a `coffee` theme for better illustration.

* [Change CSS custom property value depending on theme in Tailwind v4](https://stackoverflow.com/a/79386856/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let currentTheme;
    const body = document.body;

    function setLightTheme() {
      body.setAttribute('data-theme', 'light');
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
    setDarkTheme(); // Set dark theme first time

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    /* Detect variant by classname */
    @custom-variant light (&:where(.light, .light *));
    @custom-variant coffee (&:where(.coffee, .coffee *));

    /* Detect variant by data-theme attribute */
    @custom-variant light (&:where([data-theme=light], [data-theme=light] *));
    @custom-variant coffee (&:where([data-theme=coffee], [data-theme=coffee] *));

    /* You can use either one, both, or another custom solution. If you use both at the same time, both will work, and the stronger CSS specificity will win, determining how the theme will appear. */
    /* https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity */
    </style>

    <div class="flex flex-col gap-4 m-4">
      <button
        class="px-4 py-2 rounded-lg border
          bg-black light:bg-white coffee:bg-orange-950
          text-white light:text-black coffee:text-orange-200
          cursor-pointer
        "
        onclick="toggleTheme()"
      >
        Toggle light/dark/coffee mode
      </button>
      <p
        class="
          p-4 rounded-lg
          bg-black light:bg-white coffee:bg-orange-950
          text-white light:text-black coffee:text-orange-200
        "
      >
        This is a themed paragraph. The theme changes dynamically.
      </p>
    </div>

<!-- end snippet -->

Some related question for `@custom-variant`:
* [How to use custom color themes (e.g. dark or more) in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to access all the direct children of a div in Tailwind CSS?](https://stackoverflow.com/a/79426418/15167500)
* [Can I apply multiple classes to children at once in TailwindCSS](https://stackoverflow.com/a/79426610/15167500)
* [TailwindCSS @screen how to use](https://stackoverflow.com/a/79431283/15167500)
