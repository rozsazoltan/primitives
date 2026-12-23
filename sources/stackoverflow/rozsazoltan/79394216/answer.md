# Stack Overflow Question 79394216 — Answers

- Question ID: 79394216
- Question title: TailwindCSS v4 Play CDN not working with jQuery
- Question URL: https://stackoverflow.com/questions/79394216/tailwindcss-v4-play-cdn-not-working-with-jquery
- Question author: Max Lumnar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79394252
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79394216/tailwindcss-v4-play-cdn-not-working-with-jquery/79394252#79394252
- Question author: Max Lumnar

### Answer Markdown

### Update

I reported the bug to the TailwindCSS team in [`tailwindlabs/tailwindcss` #15977](https://github.com/tailwindlabs/tailwindcss/issues/15977). It will be fixed in the next release.

- [Fixed in `tailwindlabs/tailwindcss` PR #15978](https://github.com/tailwindlabs/tailwindcss/pull/15978)

> Our `@tailwindcss/browser` build is intended to run inside a `<script>` tag inside browsers. Because of how variable assignment within `<script>` tags work, all variables that were defined within that script are currently assigned on the global namespace.
> 
> This is especially troublesome as eslint uses `$` as a valid mangling character so importing the CDN build would now redefine `globalThis.$ `which collides with many very popular JavaScript libraries.
> 
> In order to avoid polluting the global namespace, this PR changes the build step to emit an IIFE (so all vars defined are scroped to the function closure instead of the global namespace).

Fixed from v4.0.1 onwards.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    $(document).ready(function () {
      alert("Hello world");
    });

<!-- language: lang-html -->

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://unpkg.com/@tailwindcss/browser@4.0.1"></script>

<!-- end snippet -->

### Original (reproducible in the `4.0.0` version only)

It looks like the TailwindCSS v4 CDN also uses the `$()` function. I think it might be best if you stop using it and switch to the `jQuery()` function, or declare another shorthand function.

The last declared `$()` function will always run. Since you loaded TailwindCSS second, jQuery's $ function got overwritten. Reversing the order isn't a solution either, because in that case, TailwindCSS would lose its `$()` function.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    console.log($)

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4.0.0"></script>

<!-- end snippet -->

### Solutions

Instead of `$()`, use the `jQuery()` function:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    jQuery(document).ready(function () {
      alert("Hello world");
    });

<!-- language: lang-html -->

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://unpkg.com/@tailwindcss/browser@4.0.0"></script>

<!-- end snippet -->

Or, you can restore the `j()` (or some similar shorthand function) functionality using `jQuery()` function.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    // Restore "j()" (instead of "$()") to work as jQuery
    window.j = window.jQuery = jQuery.noConflict();

    j(document).ready(function () {
      alert("Hello world");
    });

<!-- language: lang-html -->

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://unpkg.com/@tailwindcss/browser@4.0.0"></script>

<!-- end snippet -->

The error did not occur when using TailwindCSS v3, by the way. Since the v3 CDN did not include the `$()` function.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    $(document).ready(function () {
      alert("Hello world");
    });

<!-- language: lang-html -->

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>

<!-- end snippet -->
