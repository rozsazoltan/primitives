# Stack Overflow Question 79735127

- Question ID: 79735127
- Title: Two elements with a shared parent scrollbar and sticky headers
- URL: https://stackoverflow.com/questions/79735127/two-elements-with-a-shared-parent-scrollbar-and-sticky-headers
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I only included the image as an illustration of the look I want to achieve later, which is why I believe the desired result can't be done in a single shared table. That's why, by the end of the question, I split my code into two separate parents.

[![table gnatt illustration][1]][1]

If I have a single table, I can easily set up a sticky header, since I can limit the table's dimensions.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-h-screen h-fit w-1/4 overflow-x-auto">
      <div class="sticky top-0 h-10 w-[2000px] bg-green-500 text-white z-10">Sticky Table Header</div>
      <div>
        <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #1</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
      </div>
      <div>
        <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #2</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        <div class="h-40 w-[2000px] bg-gray-100">Row</div>
      </div>
    </div>

<!-- end snippet -->

If I place two tables inside the parent container, I can't make each table's dimensions too small, because then each one will get its own scrollbar - and I want the whole thing to scroll together on the Y-axis.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex h-screen w-screen overflow-y-auto divide-x-2">
      <!-- without max-h-screen -->
      <div class="h-fit w-1/4 overflow-x-auto">
        <div class="sticky top-0 h-10 w-[2000px] bg-green-500 text-white z-10">Sticky Table Header</div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #1</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #2</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
      </div>
      <!-- without max-h-screen -->
      <div class="h-fit w-3/4 overflow-x-auto">
        <div class="h-10 sticky top-0 w-[2000px] bg-amber-500 text-white z-10">Sticky Gantt Header</div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-amber-300">Sticky Group Header #1</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-amber-300">Sticky Group Header #2</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
      </div>
    </div>

<!-- end snippet -->

In this case, however, sticky doesn't work as expected, because the table height is not limited, and therefore no actual scrolling happens inside the table itself.

If I maximize my table's height, the sticky works correctly because I'm actually scrolling the sticky's parent. However, this way I can't scroll the two elements together as one.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex h-screen w-screen overflow-y-auto divide-x-2">
      <!-- with max-h-screen -->
      <div class="max-h-screen h-fit w-1/4 overflow-x-auto">
        <div class="sticky top-0 h-10 w-[2000px] bg-green-500 text-white z-10">Sticky Table Header</div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #1</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-green-300">Sticky Group Header #2</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
      </div>
      <!-- with max-h-screen -->
      <div class="max-h-screen h-fit w-3/4 overflow-x-auto">
        <div class="h-10 sticky top-0 w-[2000px] bg-amber-500 text-white z-10">Sticky Gantt Header</div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-amber-300">Sticky Group Header #1</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
        <div>
          <div class="sticky top-10 w-[2000px] bg-amber-300">Sticky Group Header #2</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
          <div class="h-40 w-[2000px] bg-gray-100">Row</div>
        </div>
      </div>
    </div>

<!-- end snippet -->

How can I scroll the two tables in sync while keeping the sticky header?


  [1]: https://i.sstatic.net/pz1tECQf.png
