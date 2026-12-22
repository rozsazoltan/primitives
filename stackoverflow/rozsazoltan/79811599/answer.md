# Stack Overflow Question 79811599 — Answers

- Question ID: 79811599
- Question title: The `max-w-prose` utility works with the value 65ch, but it’s not documented and cannot be disabled even with `--spacing-prose: initial;`
- Question URL: https://stackoverflow.com/questions/79811599/the-max-w-prose-utility-works-with-the-value-65ch-but-it-s-not-documented-and
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79811600
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79811599/the-max-w-prose-utility-works-with-the-value-65ch-but-it-s-not-documented-and/79811600#79811600
- Question author: rozsazoltan

### Answer Markdown

Yes, it was added back in 2020 through [PR #2574](https://github.com/tailwindlabs/tailwindcss/pull/2574) as a fixed `max-w-prose` utility. It's indeed poorly documented.

In TailwindCSS v4, you can access and disable any utility through the CSS property it controls (for example, in the case of `max-w-*`, there's a `--max-width-*` namespace you can use), like [this](https://play.tailwindcss.com/YglBpwb47j):
* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.1.17"></script>
    <style type="text/tailwindcss">
    @theme {
      --max-width-prose: initial;
    }
    </style>

    The div will be full screen width because max-w-prose is a non-existent value, so it won't take effect
    <div class="w-screen max-w-prose bg-amber-400">OK</div>

    max-w-0 is not overridden by max-w-prose because it's a non-existent value, so it won't take effect
    <div class="w-screen max-w-prose! max-w-0 bg-amber-600">OK</div>

<!-- end snippet -->
