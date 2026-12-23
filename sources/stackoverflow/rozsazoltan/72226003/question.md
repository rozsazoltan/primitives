# Stack Overflow Question 72226003

- Question ID: 72226003
- Title: How to change the background-color of unchecked checkbox?
- URL: https://stackoverflow.com/questions/72226003/how-to-change-the-background-color-of-unchecked-checkbox
- Question author: Yuray
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have checkbox input with `class="accent-gray-500"`.

How can I change background-color of "unchecked" state? Tried to add e.g. `bg-red-500` to input class, but no luck. The checkbox before the input field remains white.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <input type="checkbox" class="bg-red-500" /> <!-- here -->
    <input type="checkbox" class="bg-red-500" checked />
    <input type="checkbox" class="accent-gray-500 bg-red-500" /> <!-- here -->
    <input type="checkbox" class="accent-gray-500 bg-red-500" checked />

<!-- end snippet -->

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/ab0x4.png
