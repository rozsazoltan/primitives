# Stack Overflow Question 79707551 — Answers

- Question ID: 79707551
- Question title: Set div height to half the width minus 50px
- Question URL: https://stackoverflow.com/questions/79707551/set-div-height-to-half-the-width-minus-50px
- Question author: Alo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79707558
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79707551/set-div-height-to-half-the-width-minus-50px/79707558#79707558
- Question author: Alo

### Answer Markdown

It's a bit unconventional, but using `padding-bottom` might work well.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .example {
      --width: calc((100% / 5) - 8px);
      width: var(--width);
      padding-bottom: calc(var(--width) / 2 - 50px);
      background-color: #555;
    }

<!-- language: lang-html -->

    <div class="example"></div>

<!-- end snippet -->

Thinking about edge cases, you can ensure that the `padding-bottom` value is at least (e.g.) `10px`, even if the calculation `width/2 - 50px` results in 10, zero, or a negative value.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .example {
      --width: calc((100% / 5) - 8px);
      width: var(--width);
      padding-bottom: max(calc(var(--width) / 2 - 50px), 10px);
      background-color: #555;
    }

<!-- language: lang-html -->

    <div class="example"></div>

<!-- end snippet -->
