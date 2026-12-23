# Stack Overflow Question 78366991 — Answers

- Question ID: 78366991
- Question title: Is there a markup for word boundaries in HTML?
- Question URL: https://stackoverflow.com/questions/78366991/is-there-a-markup-for-word-boundaries-in-html
- Question author: greenoldman
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78367069
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78366991/is-there-a-markup-for-word-boundaries-in-html/78367069#78367069
- Question author: greenoldman

### Answer Markdown

Many recommended the use of the `<span>` tag. Actually, if you're interested in the "why" behind it, then the solution is to use the `display: inline-block`.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .inline-p > p {
      display: inline-block;
      margin: 0;
    }

<!-- language: lang-html -->

    <div class="inline-p">
      <p>Hello</p>
      <p>World</p>
    </div>

<!-- end snippet -->


Nevertheless, using a paragraph in this case is indeed misleading, as the two words together would constitute a single entity. Paragraphs imply the presence of distinct content. To maintain clean code, if the display truly consists of only two words, it's advisable to place them within a shared paragraph and apply a `<span>` within it.

If the goal is to keep the two texts completely separate as individual paragraphs with space between them, using `display: flex` seems the most straightforward to me. You can enable wrapping with the `flex-wrap: wrap` property. With the `gap` property, you can adjust the size of the space between them.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .container {
      display: flex;
      flex-wrap: wrap;
      gap: 0.25em;
    }

<!-- language: lang-html -->

    <div class="container">
      <p>Hello</p>
      <p>World</p>
    </div>

<!-- end snippet -->
