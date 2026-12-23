# Stack Overflow Question 79477461 — Answers

- Question ID: 79477461
- Question title: Tailwind CSS nested sub grid
- Question URL: https://stackoverflow.com/questions/79477461/tailwind-css-nested-sub-grid
- Question author: Drin Velez
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79477481
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79477461/tailwind-css-nested-sub-grid/79477481#79477481
- Question author: Drin Velez

### Answer Markdown

You can center the image with `flex`. Or any part of the div. You can also center the subgrid items using `place-items-center`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div class="w-full grid grid-cols-[auto_1fr] grid-rows-[auto_1fr_auto] gap-4">
      <!-- Loop through elements -->
      <div class="grid grid-cols-subgrid col-span-2 grid-rows-subgrid row-span-3 place-items-center">
        <!-- I am converting it to flex so that I can center the image when it is smaller -->
        <div class="w-96 h-96 bg-slate-950 flex items-center justify-center text-white">
          <img src="https://picsum.photos/300/300?1" />
        </div>
        <div class="bg-slate-700">
          <p class="bg-yellow-100 p-2">Role</p>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.
          </p>
          <p>Year - Loc</p>
        </div>
      </div>

      <div class="grid grid-cols-subgrid col-span-2 grid-rows-subgrid row-span-3 place-items-center">
        <div class="w-96 h-96 bg-slate-950 flex items-center justify-center text-white">
          <img src="https://picsum.photos/500/500?2" />
        </div>
        <div class="bg-slate-700">
          <p class="bg-yellow-100 p-2">Role</p>
          <p>
            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.
          </p>
          <p>Year - Loc</p>
        </div>
      </div>
      
      <!-- ... -->
    </div>

<!-- end snippet -->
