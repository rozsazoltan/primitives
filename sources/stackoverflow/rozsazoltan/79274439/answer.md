# Stack Overflow Question 79274439 — Answers

- Question ID: 79274439
- Question title: How to change the value of text in <p> tag when page resized
- Question URL: https://stackoverflow.com/questions/79274439/how-to-change-the-value-of-text-in-p-tag-when-page-resized
- Question author: Mostafa Hosseini
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79274464
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79274439/how-to-change-the-value-of-text-in-p-tag-when-page-resized/79274464#79274464
- Question author: Mostafa Hosseini

### Answer Markdown

### Solution #1

Using only CSS, you can create two divs and set the width range in which they are visible.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div>
      <p class="sm:hidden">This is a Test</p>
      <p class="hidden sm:block">I am sm Size</p>
    </div>

<!-- end snippet -->

### Solution #2

You can fill the content of the div using [`::before`](https://developer.mozilla.org/en-US/docs/Web/CSS/::before) or [`::after`](https://developer.mozilla.org/en-US/docs/Web/CSS/::after) pseudo-elements.

* [Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-elements) - MDN Docs
* [Setting a pseudo-element's content](https://tailwindcss.com/docs/content#setting-a-pseudo-elements-content) - TailwindCSS Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="after:content-['This_is_a_Test'] sm:after:content-['I_am_sm_Size']">
    </div>

<!-- end snippet -->
