# Stack Overflow Question 79463817 — Answers

- Question ID: 79463817
- Question title: TailwindCSS `@utility` that takes several arbitrary values
- Question URL: https://stackoverflow.com/questions/79463817/tailwindcss-utility-that-takes-several-arbitrary-values
- Question author: David Deprost
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79464174
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79463817/tailwindcss-utility-that-takes-several-arbitrary-values/79464174#79464174
- Question author: David Deprost

### Answer Markdown

You can query the entire given value using `[*]`, where the result will have `spaces` instead of `_`.

```
clipcirc-[40%_50%_50%]

--value([*]) // 40% 50% 50%
```

The only question now is how to generate the `clip-path` you requested using this result.

I believe there aren't enough options to query different values at the moment, so you need to forward the values in a format that matches the `clip-path` pattern from the start, so you can query them later using `[*]`, something like this: `clipcirc-[40%_at_50%_50%]`

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility clipcirc-* {
      clip-path: circle(--value([*]));
    }
    </style>

    <img class="clipcirc-[40%_at_50%_50%]" src="https://picsum.photos/200/200">

<!-- end snippet -->
