# Stack Overflow Question 79682943 — Answers

- Question ID: 79682943
- Question title: Horizontally center last items in grid-system by using TailwindCSS utilities
- Question URL: https://stackoverflow.com/questions/79682943/horizontally-center-last-items-in-grid-system-by-using-tailwindcss-utilities
- Question author: Mr.Singh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79682965
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79682943/horizontally-center-last-items-in-grid-system-by-using-tailwindcss-utilities/79682965#79682965
- Question author: Mr.Singh

### Answer Markdown

This is not achievable with CSS alone. It's a characteristic of the `grid` display. You can solve it using `flex`, and by adjusting the width of the child elements, you can ensure you always have 4 columns.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex flex-wrap gap-4 justify-center text-center [&>*]:w-[calc((100%-var(--spacing)*12)/4)]">
      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>
    </div>

<!-- end snippet -->

I didn't set the width individually for each child in the example. Instead, I targeted them from the parent using a custom variant: `& > *`

My calculation is:
```none
calc((100% - var(--spacing) * 4 * (4 - 1)) / 4)
```

That is, first you subtract the total width of the gaps from the full width. For `4` items, there are `3` gaps. In Tailwind CSS v4, a `gap-4` corresponds to a gap width of `var(--spacing) * 4` (as you can see in the docs). Then you divide the remaining space by the number of items.

So:
```none
(total width 100% - (gap width * number of gaps)) / number of items per row
```

This could be improved using CSS variables, since the number of gaps depends on the number of items in a row, and is always one less than that.

### TailwindCSS v4

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility special-grid {
      display: flex;
      flex-wrap: wrap;
      
      --col-num: var(--special-grid-col-num, 1);
      --gap-num: calc(var(--col-num) - 1);
      
      & > * {
        width: calc((100% - var(--gap-width) * var(--gap-num)) / var(--col-num));
      }
    }

    @utility special-grid-col-* {
      --special-grid-col-num: --value(integer, [integer])
    }

    @utility gap-* {
      --gap-width: calc(var(--spacing) * --value(integer));
      --gap-width: --value([*]);
    }
    </style>

    <div class="special-grid special-grid-col-4 xl:special-grid-col-6 justify-center gap-4 text-center">
      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>
      
      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>
    </div>

<!-- end snippet -->

I created a `special grid`-like utility that is actually a `flex` container but places a fixed number of items per row. It always forces a line break. The child elements' widths are managed automatically by the utility itself. You can specify the number of columns using a separate utility called `special-grid-col-*`.

To calculate the widths correctly, I had to duplicate the `gap-*` utility because the original only sets the CSS `gap` property and does not create a CSS variable. In this new `gap-*` utility, don't modify the `gap` again; only store its value in a variable - this also handles both the gap count and arbitrary gap values.

With these new utilities, you can create a responsive `flex` container with a controlled number of columns. In the example, it defaults to 4 columns, then switches to 6 columns from the `xl` breakpoint onward. Here's how both work:
* [Example before `xl` breakpoint (4 cols)](https://play.tailwindcss.com/5Wv0bURMki?size=540x720&file=css) - Tailwind Play
* [Example after `xl` breakpoint (6 cols)](https://play.tailwindcss.com/5Wv0bURMki?size=1280x720&file=css) - Tailwind Play

### TailwindCSS v3

I'm primarily writing my answers for v4 now, since as we move forward, this will become the more widely used version and the answers will stay more up-to-date. That said, here's how the previous utilities would look in v3.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      plugins: [
        tailwind.plugin(({ addUtilities }) => {
          const colCounts = [1, 2, 3, 4, 6]

          const utilities = {}

          colCounts.forEach((count) => {
            const gapCount = count - 1
            // Unfortunately, v3 still works with static gap values
            // It requires more effort to customize it and to retrieve the exact width value from the gap-* utility
            const gapWidth = '1rem'
            
            const widthCalc = `calc((100% - ${gapWidth} * ${gapCount}) / ${count})`
            
            utilities['.special-grid'] = {
              display: 'flex',
              flexWrap: 'wrap',
            }

            utilities[`.special-grid-col-${count} > *`] = {
              width: widthCalc,
            }
          })

          addUtilities(utilities, ['responsive'])
        }),
      ],
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="special-grid special-grid-col-4 xl:special-grid-col-6 justify-center gap-4 text-center">
      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>
      
      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>

      <div class="border border-gray-800">
        <h5 class="text-2xl mb-2">Heading</h5>
        <p>Content Content Content Content</p>
      </div>
    </div>

<!-- end snippet -->
