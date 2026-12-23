# Stack Overflow Question 79823522

- Question ID: 79823522
- Title: How can I create an outline that visually curves outward using utilities?
- URL: https://stackoverflow.com/questions/79823522/how-can-i-create-an-outline-that-visually-curves-outward-using-utilities
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My goal is to achieve a designer-created corner decoration in the top-left, where multiple border lines branch out. However, border-radius does not allow bending a corner in multiple directions within a single component.

[![enter image description here][1]][1]

I tried using multiple DOM elements to achieve the effect, but then the original border becomes visible. How can I hide those borders?

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-white border-2 border-gray-200">
        <!-- top-left (bg important) -->
        <div class="absolute -top-6 -left-6 size-24 bg-white border-2 border-gray-200 rounded-br-4xl">
          <div class="absolute top-5 -right-6 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- NEW -->
          <div class="absolute -bottom-6 left-5 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- NEW -->
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

Because of the middle arc, I need to increase the size of the parent `div.absolute` to get a larger bottom-right arc on it. I can hide the overflowing parts with `overflow-hidden`, but then the original border of the div does not disappear.

I also added two more elements to simulate the outward-curving borders, but in that case straight borders of the parent absolute element remain visible.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-white border-2 border-gray-200 overflow-hidden"> <!-- overflow-hidden -->
        <!-- top-left (bg important) -->
        <div class="absolute -top-6 -left-6 size-24 bg-white border-2 border-gray-200 rounded-br-4xl">
          <div class="absolute top-5 -right-6 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- NEW -->
          <div class="absolute -bottom-6 left-5 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- NEW -->
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

  [1]: https://i.sstatic.net/65jFLedB.png
