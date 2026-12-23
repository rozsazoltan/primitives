# Stack Overflow Question 79473580 — Answers

- Question ID: 79473580
- Question title: Why tailwindcss is not working properly in nextJs?
- Question URL: https://stackoverflow.com/questions/79473580/why-tailwindcss-is-not-working-properly-in-nextjs
- Question author: Gunaraj Khatri
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79473643
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79473580/why-tailwindcss-is-not-working-properly-in-nextjs/79473643#79473643
- Question author: Gunaraj Khatri

### Answer Markdown

### Problem: Incorrect base style declaration (overly strong rule)

You have created an explicitly stronger rule than all Tailwind CSS classes with your default theme settings. Place your default settings inside `@layer base`.

> If you want to add your own default base styles for specific HTML elements, use the `@layer` directive to add those styles to Tailwind's `base` layer.

* [Adding base styles](https://tailwindcss.com/docs/adding-custom-styles#adding-base-styles) - TailwindCSS v4 Docs
* [How to set default border-color](https://tailwindcss.com/docs/upgrade-guide#default-border-color) - TailwindCSS v3 to v4 upgrade guide
    * The `border-color` is just a specific example; observe how it sets the default style value.

> Use the `components` layer for any more complicated classes you want to add to your project that you'd still like to be able to override with utility classes.
> 
> Traditionally these would be classes like `card`, `btn`, `badge` — that kind of thing.

* [Adding component classes](https://tailwindcss.com/docs/adding-custom-styles#adding-component-classes)

> If you'd like to add your own base styles on top of Preflight, add them to the base CSS layer in your CSS using `@layer base`.

* [Extending Preflight: how to set default styles](https://tailwindcss.com/docs/preflight#extending-preflight) - TailwindCSS v4 Docs

I simplified your CSS code a bit to illustrate the difference between using `@layer` and not using it.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer base {
      h1 {
        color: #171717;
      }
    }
    </style>

    <h1 class="text-blue-500">
      text-blue-500 is stronger
    </h1>

<!-- end snippet -->

Without `@layer base`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    h1 {
      color: #171717;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <h1 class="text-blue-500">
      text-blue-500 is not stronger<br>
      Tailwind CSS rules will not be stronger than rules outside their own @layer
    </h1>

<!-- end snippet -->
