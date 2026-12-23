# Stack Overflow Question 79809280

- Question ID: 79809280
- Title: `max-h-full` seems to be ignored when `h-fit` is used in tailwindcss
- URL: https://stackoverflow.com/questions/79809280/max-h-full-seems-to-be-ignored-when-h-fit-is-used-in-tailwindcss
- Question author: bj0
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have 2 vertical lists of items stacked on each other vertically (here's a mockup: https://play.tailwindcss.com/X5ROLUVlVN).

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="grid h-screen w-screen bg-amber-200 p-2">
      <div class="absolute top-0 left-0 ml-10 grid h-fit max-h-full w-1/4 gap-2 overflow-hidden bg-amber-400 py-2">
        <!-- <div class="grid overflow-hidden"> -->
          <div class="grid overflow-auto p-2 bg-amber-700">
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
          </div>
        <!-- </div> -->
        <!-- <div class="grid overflow-hidden"> -->
          <div class="grid overflow-auto p-2 bg-blue-300">
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
            <div>ioheaf</div>
          </div>
          
        <!-- </div> -->
      </div>
    </div>


<!-- end snippet -->

When the lists are small enough that both fit in the parent container, I want them to shrink to their content.  I get this behavior with `h-fit` on `div` with `absolute` (you can see this by deleting a bunch of the items in the first list).

When the lists are too big, I want the `div` with `absolute` to be capped at the container height and the space to be split as a `grid`.  I get this behavior with `h-full`.

I thought that if I used `h-fit max-h-full`, I would get both behaviors, but it seems to ignore the `max-h-full` and the `div` just expands outside the bounds of its container.  Am I misunderstanding how max height works?  Is there another way to accomplish this?  I'd prefer to use only tailwind/css (no js).
