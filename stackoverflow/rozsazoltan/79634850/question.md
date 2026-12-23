# Stack Overflow Question 79634850

- Question ID: 79634850
- Title: css line-clamp continues to display text after limit
- URL: https://stackoverflow.com/questions/79634850/css-line-clamp-continues-to-display-text-after-limit
- Question author: Tom
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Here is the code:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p class="line-clamp-3 max-w-sm bg-gray-100 p-2 rounded text-red-800 border border-gray-300 overflow-hidden">
      This is a very long paragraph that will take up multiple lines. It contains enough text to demonstrate how line-clamp works when applied to content that overflows its container.
    </p>

<!-- end snippet -->

If you don't use Tailwind, the class `line-clamp-3` essentially just means:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .line-clamp-3 {
      overflow: hidden;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 3;
    }

<!-- language: lang-html -->

    <p class="line-clamp-3" style="max-width: 100px;">
      This is a very long paragraph that will take up multiple lines. It contains enough text to demonstrate how line-clamp works when applied to content that overflows its container.
    </p>

<!-- end snippet -->

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/wmHquMY8.png

The picture shows what I am getting. The problem is that after the 3rd line, "enough text to..." I expect the text to end. However, it continues in a new line to display more text, "demonstrating how line-clamp" on the 4th line. 

The 4th line is not completely visible, you can only see a little bit of the text.

It just doesn't make any sense to me. What seems wrong there?
