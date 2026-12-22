# Stack Overflow Question 79827326 — Answers

- Question ID: 79827326
- Question title: How is the specificity determined when both utility class and layer components (of Tailwind CSS) is applied on same element
- Question URL: https://stackoverflow.com/questions/79827326/how-is-the-specificity-determined-when-both-utility-class-and-layer-components
- Question author: Sree Nath
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79827474
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79827326/how-is-the-specificity-determined-when-both-utility-class-and-layer-components/79827474#79827474
- Question author: Sree Nath

### Answer Markdown

[Wongjn gave a very good short explanation](https://stackoverflow.com/a/79827344/15167500) - I just want to provide a few examples of how you can manually set up different layer orders according to your own needs.

So you can place the `components` layer later if you import TailwindCSS manually instead of using `@import "tailwindcss";`:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer theme, base, utilities, components; /* components moved to highest level */

    @import "tailwindcss/theme.css" layer(theme);
    @import "tailwindcss/preflight.css" layer(base);
    @import "tailwindcss/utilities.css" layer(utilities);

    @layer components {
      .card {
        background-color: aquamarine;
        padding: 45px;
        color: blueviolet;
        border-radius: 10px;
      }
    }
    </style>

    <div class="bg-red-100 p-5 border-2 m-10 card">
      Hi i am sree
    </div>

<!-- end snippet -->

Of course, changing the order can cause unexpected behavior with many online examples, UI packages, and other tools that rely on the `components` and `utilities` layers. For that reason, I would rather introduce a new custom layer, make it stronger than `utilities`, and use it only when necessary:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer theme, base, components, utilities, app; /* original layer ordering + extra new "app" layer */

    @import "tailwindcss/theme.css" layer(theme);
    @import "tailwindcss/preflight.css" layer(base);
    @import "tailwindcss/utilities.css" layer(utilities);

    @layer app {
      .card {
        background-color: aquamarine;
        padding: 45px;
        color: blueviolet;
        border-radius: 10px;
      }
    }
    </style>

    <div class="bg-red-100 p-5 border-2 m-10 card">
      Hi i am sree
    </div>

<!-- end snippet -->

References:
* [How can I insert a custom layer between TailwindCSS's default base, components and utilities layers?](https://stackoverflow.com/q/79714575/15167500)
* [What is the order of precedence for CSS?](https://stackoverflow.com/a/79777221/15167500)
* [In which order do CSS stylesheets override?](https://stackoverflow.com/a/79777970/15167500)
