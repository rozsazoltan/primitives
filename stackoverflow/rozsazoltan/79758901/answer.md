# Stack Overflow Question 79758901 — Answers

- Question ID: 79758901
- Question title: Why don’t Tailwind fractional spacing classes like mr-1.5 apply in my project, while mr-1 and mr-2 work?
- Question URL: https://stackoverflow.com/questions/79758901/why-don-t-tailwind-fractional-spacing-classes-like-mr-1-5-apply-in-my-project-w
- Question author: Olivér Raisz
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79758931
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79758901/why-don-t-tailwind-fractional-spacing-classes-like-mr-1-5-apply-in-my-project-w/79758931#79758931
- Question author: Olivér Raisz

### Answer Markdown

TailwindCSS is not intended to apply these. In v4, set `--spacing` in such a way that you don't need fractions. In many cases, fractional numbers were only kept for better compatibility with v3. You can find an official answer about this here:
* [[v4] Dynamically generated margin, padding, width, height, etc.; does not work with decimal numbers](https://github.com/tailwindlabs/tailwindcss/issues/16229)

> This syntax is intended for simple numbers, the reason we made it work for `.5` is because we already had `m-1.5` in Tailwind CSS v3 and wanted it to be backwards compatible.
> 
> The purpose of this is feature is to solve a Tailwind CSS v3 issue where it is not clear that why `w-28` works, but `w-30` does not (v3 docs for the default spacing scale: [v3.tailwindcss.com/docs/customizing-spacing#default-spacing-scale](https://v3.tailwindcss.com/docs/customizing-spacing#default-spacing-scale))

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --spacing: 0.1rem; /* default: 0.25rem */
    }
    </style>

    <div class="m-20 p-40 bg-sky-300">Hello World (m-20 = 0.1*20 & p-40 = 0.1*40)</div>

<!-- end snippet -->


If for some reason you need such special values, you can extend them with a custom namespace, either globally using `--spacing-*` (making the value available simultaneously in margin, padding, etc.)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --spacing-custom: --spacing(20.2);
    }
    </style>

    <div class="m-custom p-custom bg-sky-300">Hello World</div>

<!-- end snippet -->

or locally using `--{property}-*`, e.g., for margin with `--margin-*`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --margin-custom: --spacing(20.2);
      --padding-another: --spacing(10.9);
    }
    </style>

    <div class="m-custom p-another bg-sky-300">Hello World</div>

<!-- end snippet -->

### Recommended arbitrary value for custom decimal numbers

By the way, for using any fractional `--spacing` value, I recommend using an arbitrary value for a one-time declaration, something like this:

> If you want to use any number, then you can use arbitrary value syntax, e.g.: `m-[0.123px]` If you still want to use the value as a multiplier using the spacing scale, you can use the [`--spacing()` function](https://tailwindcss.com/docs/functions-and-directives#spacing-function):
> ```html
> <div class="w-[--spacing(120.1)]"></div>
> ```

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-[--spacing(20.2)] p-[--spacing(10.9)] bg-sky-300">Hello World</div>

<!-- end snippet -->

## Answer 2 of 2

- Answer ID: 79758955
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79758901/why-don-t-tailwind-fractional-spacing-classes-like-mr-1-5-apply-in-my-project-w/79758955#79758955
- Question author: Olivér Raisz

### Answer Markdown

> I tried using `mr-[0.375rem]` instead for example, but that didn't help either

The arbitrary value (which should always work by default) and the `.5` fractional numbers (which [only work as `.5` for v3 compatibility](https://stackoverflow.com/a/79758931/15167500)) should both work. The fact that they don't suggests that TailwindCSS cannot detect these classes. The TailwindCSS engine scans your source code, so it’s important to include the necessary classes explicitly.

So `mr-${value}` doesn't work because it can't detect that the JS variable value will be `2.5`. It's puzzling that the arbitrary value isn't working for you - that's what caught my attention. Without a reproduction, I can only speculate, but perhaps this is part of the problem. `mr-1` and `mr-2` probably only work because they are used elsewhere in the project, so they end up being included in the generated CSS at least once.

Another common reason in such cases is, for example, using the Tailwind CLI and the browser caching the `output.css`. When it updates, the browser doesn't load the actual `output.css` but instead pulls the old cached version, which doesn't contain the class declarations for the new `mr-2.5` or arbitrary values.

So if some values work and others don't, I would check the following:
* The file where you wrote the class name is saved (a common mistake when developing without autosave is forgetting to save the file).
* The browser is loading the new `output.css` (this is especially important when using the Tailwind CLI, since browsers cache loaded CSS files - make sure this isn't causing the problem; <kbd>CTRL</kbd><kbd>F5</kbd> forces a cache clear and reload of the page).
* Make sure the class exists in DevTools and isn't being overridden by anything (not very relevant for the current question, but often a common mistake for others).
  * [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500)
* If the non-working classes are in a separate file from the working ones, make sure that the TailwindCSS engine can detect all files.
  * [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
  * [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
* Don't use dynamic class names like `mr-${value}`; every value must be static. For dynamic values, use a CSS variable `mr-(--value)` and then pass the JS variable via the style attribute: `style={{ "--value": $value }}`.
  * [How to build dynamically class names with Tailwind CSS](https://stackoverflow.com/a/79745137/15167500)
