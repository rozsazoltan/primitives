# Stack Overflow Question 79764220 — Answers

- Question ID: 79764220
- Question title: How to create a clean continuous grid border effect with gaps?
- Question URL: https://stackoverflow.com/questions/79764220/how-to-create-a-clean-continuous-grid-border-effect-with-gaps
- Question author: DevWebTk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79764242
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79764220/how-to-create-a-clean-continuous-grid-border-effect-with-gaps/79764242#79764242
- Question author: DevWebTk

### Answer Markdown

Well, the `z-index` has to be forgotten here, because `z-index` stacks, and when elements are added to the DOM, each subsequent element will virtually have a higher `z-index` than the previous one in the background. So the item at the start of the grid has a smaller `z-index`, and the item at the end of the grid virtually has a higher `z-index`, which is not consistent. You can't control this - it will always be like that.

Instead, you can think about solutions where you don't overlap other elements. For example, by modifying the `gap-*` utility, you can store the gap size in a variable and then use it to place vertical borders with before and horizontal borders with after, which should be `100% + 2*gap` in size. Then you need to offset them backward by `1*gap`. This solution only works if there is no gap between the elements, because the line only extends up to the end of the gap.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility gap-* {
      --grid-gap: --spacing(--value(integer));
      --grid-gap: --value([*]);
    }

    @utility grid-lines {
      overflow: hidden;
      
      & > * {
        position: relative;
        padding: 1rem;

        @variant before {
          display: block;
          position: absolute;
          inset: 0;
          height: calc(100% + var(--grid-gap, 0) * 2);
          border-inline: 2px solid #fff;
          translate: 0 calc(var(--grid-gap, 0) * -1);
        }

        @variant after {
          display: block;
          position: absolute;
          inset: 0;
          width: calc(100% + var(--grid-gap, 0) * 2);
          border-block: 2px solid #fff;
          translate: calc(var(--grid-gap, 0) * -1) 0;
        }
      }
    }
    </style>

    <body class="bg-gray-800 p-4">
      <section class="w-full overflow-hidden bg-gray-900 p-2 text-white">
        <div class="grid grid-lines h-full grid-cols-4 grid-rows-6 gap-10 *:bg-gray-700">
          <div class="row-span-6">A</div>
          <div class="col-span-2 row-span-2">B</div>
          <div class="row-span-6">C</div>
          <div class="row-span-4">D</div>
          <div class="row-span-4">E</div>
        </div>
      </section>
    </body>

<!-- end snippet -->
