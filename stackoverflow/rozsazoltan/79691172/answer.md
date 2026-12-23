# Stack Overflow Question 79691172 — Answers

- Question ID: 79691172
- Question title: How can I use the -webkit-text-stroke setting similarly to the stroke-* utility?
- Question URL: https://stackoverflow.com/questions/79691172/how-can-i-use-the-webkit-text-stroke-setting-similarly-to-the-stroke-utility
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79691173
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79691172/how-can-i-use-the-webkit-text-stroke-setting-similarly-to-the-stroke-utility/79691173#79691173
- Question author: rozsazoltan

### Answer Markdown

Well, you can list multiple values inside `--value`. And you can also declare multiple `--value`s within a single utility. The Tailwind engine will only retain those CSS properties that are valid for the given invocation.

For example, the color you wrote can be combined with the width since in almost all cases their naming conflicts can be ruled out. Following this logic, I would merge the two utilities as follows.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --stroke-none: unset;
    }

    @utility text-stroke-* {
      -webkit-text-stroke-width: calc(--value(integer) * 0.5px);
      -webkit-text-stroke-width: --value(--stroke-*, [*]);

      --tw-stroke-color: --value(--color-*);
      -webkit-text-stroke-color: var(--tw-stroke-color, black);
    }
    </style>

    <div class="grid grid-cols-2 gap-4">
      <p class="
        text-6xl
        text-stroke-sky-500 text-stroke-4
      ">
        1. Hello world!
      </p>

      <p class="
        text-6xl
        text-stroke-sky-500 text-stroke-none! text-stroke-4
      ">
        2. Hello world!
      </p>

      <p class="
        text-6xl text-transparent
        text-stroke-4
      ">
        3. Hello world!
      </p>

      <p class="
        text-6xl text-transparent
        text-stroke-sky-500 text-stroke-4
      ">
        4. Hello world!
      </p>
    </div>

<!-- end snippet -->

Additionally, I declared a special - non-default: `--stroke-*` - namespace in `@theme`, which can be used to extend the `width` values with custom names and their associated values. By default, I created a none name, which maps to the valid unset value.

**Note**: _Unfortunately, I can't name the namespace `--text-stroke-*` because `--text-*` is a special default namespace used for fonts, font sizes, and text colors. Of course, if you have a better name idea, you can rename the namespace yourself. Everywhere I use `--stroke`, just replace it with your own name._

```css
@utility text-stroke-* {
  -webkit-text-stroke-width: calc(--value(integer) * 0.5px);
  -webkit-text-stroke-width: --value(--stroke-*, [*]);

  --tw-stroke-color: --value(--color-*);
  -webkit-text-stroke-color: var(--tw-stroke-color, black);
}
```

The `--value(--color-*)`, as you used it, passes the color written in place of `*`, so in the case of `text-stroke-sky-500`, the `--color-sky-500` is a valid color and will be applied. I store this in a CSS variable, which allows me to use the variable on the next line and set a `black` fallback color if it's missing.

For the width, I implemented two separate settings, which do not conflict with each other. In the first case, I interpret the number written in place of `*` using `--value(integer)`, and in this case, the number is multiplied by `0.5px` - that's why `text-stroke-4` is valid and results in a `2px` width.

For the second width setting, I provide access to my own special - previously detailed - `--stroke-*` namespace. In addition, I allow any arbitrary value separated by a comma. Listing with commas just saved a third line:

```css
-webkit-text-stroke-width: --value(--stroke-*);
-webkit-text-stroke-width: --value([*]);
```

This is shortened by listing with commas.
