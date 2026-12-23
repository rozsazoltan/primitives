# Stack Overflow Question 79441698

- Question ID: 79441698
- Title: From v4 the reset style cannot be overridden by TailwindCSS classes
- URL: https://stackoverflow.com/questions/79441698/from-v4-the-reset-style-cannot-be-overridden-by-tailwindcss-classes
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Padding is just a specific example. The focus is on setting a default configuration and then overriding it with TailwindCSS.

By default, I reset the padding of all elements to 0. After that, I expect that just like in v3, in v4 as well, TailwindCSS's `px` and `py` (and other padding) classes will override this setting.

Expected behavior: rectangle, as `px-{number}` is greater than `py-{number}`; Result: square, as neither `px` nor `py` is valid.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    * {
      padding: 0;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    TailwindCSS v4 - Expected: rectangle (not working in v4)
    <div class="bg-red-200 w-32 h-32 px-32 py-16"></div>

<!-- end snippet -->

However it still worked in TailwindCSS v3.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    * {
      padding: 0;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    TailwindCSS v3 - Expected: rectangle (working in v3)
    <div class="bg-red-200 w-32 h-32 px-32 py-16"></div>

<!-- end snippet -->

Note: The question was inspired by [wongjn's GitHub comment](https://github.com/tailwindlabs/tailwindcss/discussions/16494#discussioncomment-12209814).
