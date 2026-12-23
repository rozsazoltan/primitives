# Stack Overflow Question 79763537 — Answers

- Question ID: 79763537
- Question title: How to make a pseudo-element span full width of grid container but align with specific grid item in Tailwind CSS?
- Question URL: https://stackoverflow.com/questions/79763537/how-to-make-a-pseudo-element-span-full-width-of-grid-container-but-align-with-sp
- Question author: DevWebTk
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79763766
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79763537/how-to-make-a-pseudo-element-span-full-width-of-grid-container-but-align-with-sp/79763766#79763766
- Question author: DevWebTk

### Answer Markdown

[Temani Afif's answer](https://stackoverflow.com/a/79763659/15167500) makes great use of the new anchors. However, as of today they are still classified as Limited, meaning they're not available in every browser and they raise the minimum browser version requirement for your project. Let's compare this with TailwindCSS v4's minimum requirement to see where and by how much it increases it:

* https://tailwindcss.com/docs/compatibility (Baseline 2023)
* https://caniuse.com/css-anchor-positioning (Limited (**Warning**))
* https://caniuse.com/mdn-css_properties_anchor-name (Limited (**Warning**))

|Tailwind CSS v4 (without `anchor` positioning)|with `anchor` positioning||
|---|---|---|
|Chrome 111|Chrome 125|(+)|
|Safari 16.4|Safari 26.0|(+++)|
|Firefox 128|Important: not supported|(ERR)|

So currently, Chrome adopted it early, Safari quite late, and Firefox still hasn't implemented it to this day. With that in mind, I recommend using anchor positioning with great caution.

Temani's answer is pretty great for CSS. Let's see how anchor positioning can be implemented manually into the TailwindCSS utility system:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility line-on-* {  
      &::after {
        content: "";
        position: absolute;
        height: 2px;
        background-color: var(--color-red-500);
        bottom: anchor(--value([*]) bottom);
      }
    }

    @utility line-from-* {  
      &::after {
        left: anchor(--value([*]) left);
      }
    }

    @utility line-to-* {  
      &::after {
        right: anchor(--value([*]) right);
      }
    }
    </style>

    <body class="bg-gray-800">
      <section class="h-[100vh] w-full bg-gray-900 p-4 text-white">
        <div class="grid grid-cols-4 grid-rows-6 gap-5">
          <div class="row-span-6 border border-white [anchor-name:--A]">A</div>
          <div class="col-span-2 border border-white [anchor-name:--B]">B</div>
          <div class="row-span-6 border border-white [anchor-name:--C]">C</div>
          <div class="row-span-4 border border-white [anchor-name:--D]">D</div>
          <div class="row-span-4 border border-white [anchor-name:--E]">E</div>
          <div class="col-span-2 border border-white [anchor-name:--F]">F</div>
        </div>

        <span class="line-on-[--B] line-from-[--A] line-to-[--C]"></span>
        <span class="line-on-[--D] line-from-[--A] line-to-[--C]"></span>
        <span class="line-on-[--A] line-from-[--A] line-to-[--C]"></span>
      </section>
    </body>


<!-- end snippet -->

## Answer 2 of 3

- Answer ID: 79763631
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79763537/how-to-make-a-pseudo-element-span-full-width-of-grid-container-but-align-with-sp/79763631#79763631
- Question author: DevWebTk

### Answer Markdown

If we drop the `after:` variant, we could write a utility directly on the parent element to make it relative, and then set up the before and after pseudo-elements within it.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility border-line-* {  
      position: relative;
      
      &::before, &::after {
        content: "";
        position: absolute;
        left: -100vw;
        height: calc(--value(integer) * 2px);
        height: --value([length]);
        width: 200vw;
      }
      
      /* Top line */
      /*
      &::before {
        top: 0;
        background-color: var(--color-blue-500);
      }
      */
      
      /* Bottom line */
      &::after {
        bottom: 0;
        background-color: var(--color-red-500);
      }
    }
    </style>

    <body class="bg-gray-800 overflow-x-hidden">
      <section class="h-[100vh] w-full bg-gray-900 p-4 text-white">
        <div class="grid grid-cols-4 grid-rows-6 gap-5">
          <div class="row-span-6 border border-white border-line-1">A</div>
          <div class="col-span-2 border border-white border-line-1">B</div>
          <div class="row-span-6 border border-white">C</div>
          <div class="row-span-4 border border-white border-line-1">D</div>
          <div class="row-span-4 border border-white">E</div>
          <div class="col-span-2 border border-white">F</div>
        </div>
      </section>
    </body>

<!-- end snippet -->

The overflow still remains, I just made it a bit more consistent, since it always has to be placed in a pseudo-element.

## Answer 3 of 3

- Answer ID: 79763610
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79763537/how-to-make-a-pseudo-element-span-full-width-of-grid-container-but-align-with-sp/79763610#79763610
- Question author: DevWebTk

### Answer Markdown

In short, what you want isn't possible with CSS. You would need to align the `::after` both to the bottom of its direct parent and to the left and right edges of the `.grid`. Absolute positioning can only align to one parent at a time - the nearest relative parent.

An absolutely positioned element can only align itself relative to its parent and cannot determine its position based on the left and right edges of a larger ancestor. Here's an example where I center the line relative to its parent:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility border-line-1 {
      height: 2px;
      width: 50%;
      background-color: red;
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }
    </style>

    <body class="bg-gray-800">
      <section class="h-[100vh] w-full bg-gray-900 p-4 text-white">
        <div class="grid grid-cols-4 grid-rows-6 gap-5">
          <div class="relative row-span-6 border border-white after:border-line-1">A</div>
          <div class="relative col-span-2 border border-white after:border-line-1">B</div>
          <div class="row-span-6 border border-white">C</div>
          <div class="relative row-span-4 border border-white after:border-line-1">D</div>
          <div class="row-span-4 border border-white">E</div>
          <div class="col-span-2 border border-white">F</div>
        </div>
      </section>
    </body>

<!-- end snippet -->

Right now, the only way to be sure the border-line is long enough is with a very ugly solution, and you can prevent overflow in the `.grid` parent:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility border-line-1 {
      height: 2px;
      width: 100%;
      padding-inline: 100cqw;
      background-color: red;
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
    }
    </style>

    <body class="bg-gray-800">
      <section class="h-[100vh] w-full bg-gray-900 p-4 text-white">
        <div class="grid grid-cols-4 grid-rows-6 gap-5 overflow-hidden">
          <div class="relative row-span-6 border border-white after:border-line-1">A</div>
          <div class="relative col-span-2 border border-white after:border-line-1">B</div>
          <div class="row-span-6 border border-white">C</div>
          <div class="relative row-span-4 border border-white after:border-line-1">D</div>
          <div class="row-span-4 border border-white">E</div>
          <div class="col-span-2 border border-white">F</div>
        </div>
      </section>
    </body>

<!-- end snippet -->

Or another ugly solution:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility border-line-1 {
      height: 2px;
      background-color: red;
      position: absolute;
      bottom: 0;
      left: -100cqw;
      right: -100cqw;
    }
    </style>

    <body class="bg-gray-800">
      <section class="h-[100vh] w-full bg-gray-900 p-4 text-white">
        <div class="grid grid-cols-4 grid-rows-6 gap-5 overflow-hidden">
          <div class="relative row-span-6 border border-white after:border-line-1">A</div>
          <div class="relative col-span-2 border border-white after:border-line-1">B</div>
          <div class="row-span-6 border border-white">C</div>
          <div class="relative row-span-4 border border-white after:border-line-1">D</div>
          <div class="row-span-4 border border-white">E</div>
          <div class="col-span-2 border border-white">F</div>
        </div>
      </section>
    </body>

<!-- end snippet -->
