# Stack Overflow Question 68527235 — Answers

- Question ID: 68527235
- Question title: Add both !important & selector strategy for tailwind configuration
- Question URL: https://stackoverflow.com/questions/68527235/add-both-important-selector-strategy-for-tailwind-configuration
- Question author: jithu reddy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79641745
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68527235/add-both-important-selector-strategy-for-tailwind-configuration/79641745#79641745
- Question author: jithu reddy

### Answer Markdown

The earlier example of [repeating the `&` nesting selector](https://stackoverflow.com/a/69573881/15167500) is a great way to increase specificity. If you want to do this more readably, you can create your own variant, for example in v4:

* [`&` nesting selector](https://developer.mozilla.org/en-US/docs/Web/CSS/Nesting_selector) - MDN Docs
* [Adding custom variants](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant should [&];
    </style>

    <div class="bg-red-500 bg-green-500">Example with same specificity</div>
    <div class="bg-red-500 should:bg-green-500">Example with stronger specificity by should: variant</div>
    <div class="bg-red-500 should:should:bg-blue-500 should:bg-green-500">Example with stronger specificity by should:should: variant</div>
    <div class="bg-red-500 should:should:bg-blue-500 should:bg-green-500 should:should:should:bg-yellow-500">And the & symbols can be nested indefinitely.</div>

    <div class="bg-red-200 bg-green-200">Example with same specificity</div>
    <div class="bg-red-200 [&]:bg-green-200">Example with stronger specificity by [&]: variant</div>
    <div class="bg-red-200 [&&]:bg-blue-200 [&]:bg-green-500">Example with stronger specificity by [&&]: variant</div>
    <div class="bg-red-200 [&&]:bg-blue-200 [&]:bg-green-200 [&&&]:bg-yellow-200">And the & symbols can be nested indefinitely.</div>

<!-- end snippet -->

Or custom variant for multiple levels:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant x [&];
    @custom-variant xx [&&];
    @custom-variant xxx [&&&];
    </style>

    <div class="bg-red-500 bg-green-500">Example with same specificity</div>
    <div class="bg-red-500 x:bg-green-500">Example with stronger specificity by x: variant</div>
    <div class="bg-red-500 xx:bg-blue-500 x:bg-green-500">Example with stronger specificity by xx: variant</div>
    <div class="bg-red-500 xx:bg-blue-500 x:bg-green-500 xxx:bg-yellow-500">Example with stronger specificity by xxx: variant</div>

<!-- end snippet -->
