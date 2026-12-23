# Stack Overflow Question 79827326

- Question ID: 79827326
- Title: How is the specificity determined when both utility class and layer components (of Tailwind CSS) is applied on same element
- URL: https://stackoverflow.com/questions/79827326/how-is-the-specificity-determined-when-both-utility-class-and-layer-components
- Question author: Sree Nath
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Here is a sample snippet. My expectation is that all the styles specified in `@layer components` `.card` will be applied on the div instead of the utility classes. But the `div` takes background color from utility class.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer components{
      .card {
        background-color: aquamarine;
        padding: 45px;
        color: blueviolet;
        border-radius: 10px;
      }
    }
    </style>

    <div class="bg-red-100 p-5 border-2 m-10 card">
      Hi i am sree
    </div>


<!-- end snippet -->
