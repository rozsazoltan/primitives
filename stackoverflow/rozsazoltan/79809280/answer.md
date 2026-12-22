# Stack Overflow Question 79809280 — Answers

- Question ID: 79809280
- Question title: `max-h-full` seems to be ignored when `h-fit` is used in tailwindcss
- Question URL: https://stackoverflow.com/questions/79809280/max-h-full-seems-to-be-ignored-when-h-fit-is-used-in-tailwindcss
- Question author: bj0
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79809311
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79809280/max-h-full-seems-to-be-ignored-when-h-fit-is-used-in-tailwindcss/79809311#79809311
- Question author: bj0

### Answer Markdown

So my first thought was clearly to use `flex`, but that changes the behavior (nevertheless, I absolutely believe that flexbox is the key to the solution), and it would be nice if the smaller child filled the available space, so a `grid` nested inside a `flex` could be the solution.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="grid h-screen w-screen bg-amber-200 p-2">
      <div class="absolute top-0 left-0 ml-10 flex h-fit max-h-full w-1/4 gap-2 overflow-hidden bg-amber-400 py-2">
        <div class="grid gap-2 w-full">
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
    </div>


<!-- end snippet -->

* https://play.tailwindcss.com/UDEPjcfTm6?size=540x720
