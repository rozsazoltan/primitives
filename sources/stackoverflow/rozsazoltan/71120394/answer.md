# Stack Overflow Question 71120394 — Answers

- Question ID: 71120394
- Question title: Is there a way to adjust the angle of the linear gradient?
- Question URL: https://stackoverflow.com/questions/71120394/is-there-a-way-to-adjust-the-angle-of-the-linear-gradient
- Question author: badrianp
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79868410
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71120394/is-there-a-way-to-adjust-the-angle-of-the-linear-gradient/79868410#79868410
- Question author: badrianp

### Answer Markdown

## TailwindCSS v4

### Utilities for angle of `linear-gradient`

The **`bg-linear-*` utility is used to define the angle**. You can specify predefined directions (`bg-linear-to-r`, `bg-linear-to-t`, etc.) or an explicit angle (`bg-linear-65`, `bg-linear-85`, etc.). The colors can be set using the `from-*`, `via-*`, and `to-*` utilities.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-14 bg-linear-to-r from-cyan-500 to-blue-500"></div>
    <div class="h-14 bg-linear-to-t from-sky-500 to-indigo-500"></div>
    <div class="h-14 bg-linear-to-bl from-violet-500 to-fuchsia-500"></div>
    <div class="h-14 bg-linear-65 from-purple-500 to-pink-500"></div>

<!-- end snippet -->

### Custom `bg-color` by `linear-gradient` or `url`

In Tailwind CSS v4, you also have the option to declare custom colors. For this, you no longer need a `tailwind.config.js` configuration.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)

With a CSS-first approach, you can easily declare new custom gradients. This way, the `bgLinear` and `bgImage` properties have also been removed, and they can now be declared simply alongside regular background colors. It is not documented, but you need to use the `--background-color-*` namespace.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --background-image-orange-gradient: linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%);
      --background-image-logo: url('https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico');
    }
    </style>

    <div class="p-1 flex gap-1">
      <!-- Default bg-* utility with background-color property -->
      <div class="bg-orange-300 size-32 border-2"><!-- ... --></div>

      <!-- New bg-* utility with background-image property -->
      <div class="bg-logo size-32 border-2"><!-- ... --></div>
      <div class="bg-orange-gradient size-32 border-2"><!-- ... --></div>
    </div>

<!-- end snippet -->

You can find all such JS property -> CSS namespace conversions in the referenced [GitHub `tailwindlabs/tailwindcss` discussion #19020 by rozsazoltan](https://github.com/tailwindlabs/tailwindcss/discussions/19020).
