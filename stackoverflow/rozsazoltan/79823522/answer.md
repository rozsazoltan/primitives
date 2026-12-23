# Stack Overflow Question 79823522 — Answers

- Question ID: 79823522
- Question title: How can I create an outline that visually curves outward using utilities?
- Question URL: https://stackoverflow.com/questions/79823522/how-can-i-create-an-outline-that-visually-curves-outward-using-utilities
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79823523
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79823522/how-can-i-create-an-outline-that-visually-curves-outward-using-utilities/79823523#79823523
- Question author: rozsazoltan

### Answer Markdown

Unfortunately, `overflow-hidden` does not hide the card's outline, because it prevents the content from extending outside the DOM element, which also stops it from overlapping the border. Therefore, the border must also be placed on a new DOM element inside the card.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-white overflow-hidden"> <!-- REMOVE: border-2 border-gray-200 -->
        <!-- border -->
        <div class="absolute inset-0 border-2 border-gray-200"></div> <!-- NEW -->
        
        <!-- top-left (bg important) -->
        <div class="absolute -top-6 -left-6 size-24 bg-white border-2 border-gray-200 rounded-br-4xl">
          <div class="absolute top-5 -right-6 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div>
          <div class="absolute -bottom-6 left-5 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div>
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

Since the border has been moved inside the `div.relative` element, you need to fine-tune the position of the top-right and bottom-left arcs.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-white overflow-hidden"> <!-- REMOVE: border-2 border-gray-200 -->
        <!-- border -->
        <div class="absolute inset-0 border-2 border-gray-200"></div> <!-- NEW -->
        
        <!-- top-left (bg important) -->
        <div class="absolute -top-6 -left-6 size-24 bg-white border-2 border-gray-200 rounded-br-4xl">
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- CHANGED: top-5 to top-5.5 -->
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- CHANGED: left-5 to left-5.5 -->
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

The remaining vertical lines can simply be hidden using two new DOM elements, which will automatically appear below the element that renders the outline (or if you want to declare them in a different order, then using the correct z-index is important).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-white overflow-hidden"> <!-- REMOVE: border-2 border-gray-200 -->
        <!-- border -->
        <div class="absolute inset-0 border-2 border-gray-200"></div> <!-- NEW -->
        
        <!-- card-top-left -->
        <div class="absolute -top-6 -left-6 size-24 bg-white border-2 border-gray-200 rounded-br-4xl">
          <!-- top-right -->
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-white"></div> <!-- NEW -->
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- CHANGED: top-5 to top-5.5 -->
          <!-- bottom-left -->
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-white"></div> <!-- NEW -->
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-white border-t-2 border-l-2 border-gray-200 rounded-tl-full"></div> <!-- CHANGED: left-5 to left-5.5 -->
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

Naturally, it's very important to define the background colors of both behind and card correctly so you can create the illusion that the outline seamlessly follows the curve. Here's an example to illustrate how many elements overlap with the appropriate z-index:

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6">
      <div class="relative w-106 h-64 bg-yellow-50 overflow-hidden">
        <!-- border -->
        <div class="absolute inset-0 border-2 border-yellow-500"></div>
        
        <!-- card-top-left -->
        <div class="absolute -top-6 -left-6 size-24 bg-sky-100 border-2 border-black rounded-br-4xl">
          <!-- top-right -->
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-pink-500"></div>
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-emerald-500 border-t-2 border-l-2 border-black rounded-tl-full"></div>
          <!-- bottom-left -->
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-pink-500"></div>
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-emerald-500 border-t-2 border-l-2 border-black rounded-tl-full"></div>
        </div>

        <!-- content -->
      </div>
    </div>

<!-- end snippet -->

At this point, if you're talking about a component, it's worth grouping the appropriate `bg-*` utilities with a local variable to maintain consistent coloring.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="m-6 [--card-bg-color:var(--color-emerald-50)] [--behind-bg-color:white] [--card-border-color:var(--color-emerald-500)]">
      <div class="relative w-106 h-64 bg-(--card-bg-color) overflow-hidden">
        <!-- border -->
        <div class="absolute inset-0 border-2 border-(--card-border-color)"></div> <!-- NEW -->
        
        <!-- top-left -->
        <div class="absolute -top-6 -left-6 size-24 bg-(--behind-bg-color) border-2 border-(--card-border-color) rounded-br-4xl">
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-(--behind-bg-color)"></div> <!-- NEW -->
          <div class="absolute top-5.5 -right-6 w-6 h-6 bg-(--card-bg-color) border-t-2 border-l-2 border-(--card-border-color) rounded-tl-full"></div>
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-(--behind-bg-color)"></div> <!-- NEW -->
          <div class="absolute -bottom-6 left-5.5 w-6 h-6 bg-(--card-bg-color) border-t-2 border-l-2 border-(--card-border-color) rounded-tl-full"></div>
        </div>

        <!-- content -->
      </div>
    </div>



<!-- end snippet -->
