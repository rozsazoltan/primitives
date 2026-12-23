# Stack Overflow Question 79634850 — Answers

- Question ID: 79634850
- Question title: css line-clamp continues to display text after limit
- Question URL: https://stackoverflow.com/questions/79634850/css-line-clamp-continues-to-display-text-after-limit
- Question author: Tom
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79634869
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79634850/css-line-clamp-continues-to-display-text-after-limit/79634869#79634869
- Question author: Tom

### Answer Markdown

### Problem

The `line-clamp` CSS property is just clamping the text after set lines. But it is not removing text from the DOM.

The padding is causing the problem - I'll show you using `p-7` instead of `p-2`:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p class="line-clamp-3 max-w-sm bg-gray-100 p-7 rounded text-red-800 border border-gray-300 overflow-hidden">
      This is a very long paragraph that will take up multiple lines. It contains enough text to demonstrate how line-clamp works when applied to content that overflows its container.
    </p>

<!-- end snippet -->

The same issue occurs with native CSS as well.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .line-clamp-3 {
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
    }

<!-- language: lang-html -->

    <p class="line-clamp-3" style="max-width: 100px; padding: 4rem;">
      This is a very long paragraph that will take up multiple lines. It contains enough text to demonstrate how line-clamp works when applied to content that overflows its container.
    </p>

<!-- end snippet -->

### Solution

Apply `line-clamp-3` to the child element:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p class="max-w-sm bg-gray-100 p-7 rounded text-red-800 border border-gray-300 overflow-hidden">
      <span class="line-clamp-3">This is a very long paragraph that will take up multiple lines. It contains enough text to demonstrate how line-clamp works when applied to content that overflows its container.</span>
    </p>

<!-- end snippet -->
