# Stack Overflow Question 79764220

- Question ID: 79764220
- Title: How to create a clean continuous grid border effect with gaps?
- URL: https://stackoverflow.com/questions/79764220/how-to-create-a-clean-continuous-grid-border-effect-with-gaps
- Question author: DevWebTk
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I’m trying to build a grid layout with Tailwind CSS (v4.1) where:
 - There is a gap between items (e.g., gap-10) 
 - But the border linesshould continue across the entire container(like graph paper) 
 - The lines should form clean squares aligned with the grid, not just outline individual cells.

Here’s my current attempt:
[Tailwind Play link with my code][1]

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
      * {
        box-sizing: border-box;
      }
      @utility border-line {
        content: "";
        display: block;
        position: absolute;
        background-color: #ffffff;
      }

      @utility border-line-vertical-right {
        @apply border-line;
        height: 200vh;
        width: 1px;
        right: 0;
        top: 50%;
        transform: translateY(-50%);
      }

      @utility border-line-vertical-left {
        @apply border-line;
        height: 200vh;
        width: 1px;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
      }

      @utility border-line-horizontal-top {
        @apply border-line;
        height: 1px;
        width: 200vw;
        top: 0;
        left: 50%;
        transform: translateX(-50%);
      }

      @utility border-line-horizontal-bottom {
        @apply border-line;
        height: 1px;
        width: 200vw;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
      }
    </style>

    <body class="bg-gray-800 p-4">
      <section class="h-[90vh] w-full overflow-hidden bg-gray-900 p-2 text-white">
        <div class="grid h-full grid-cols-4 grid-rows-6 gap-10 border-1 border-white *:relative *:bg-gray-700">
          <div class="row-span-6 after:border-line-vertical-right">A</div>
          <div class="col-span-2 row-span-2 before:border-line-vertical-left after:border-line-horizontal-bottom">
            B
          </div>
          <div class="row-span-6 after:border-line-vertical-left">C</div>
          <div class="row-span-4 before:border-line-vertical-right before:border-line-horizontal-top after:border-line-vertical-right">
            D
          </div>
          <div class="row-span-4 before:border-line-vertical-right after:border-line-vertical-left">
            E
          </div>
        </div>
      </section>
    </body>

<!-- end snippet -->

This sort of works, but the problem is:
- Some lines overlap other sections.
- It’s hard to control with z-index.
- The code feels messy and unscalable.

📷 Here’s the image of the exact effect I want:
[![enter image description here][2]][2]

**Question:**
How can I create this effect in a cleaner way?

*I don’t mind changing the HTML structure or approach — I just want the grid to have continuous lines across gaps, without overlapping issues.*

Note:
This is purely a CSS positioning issue — I’m just using Tailwind classes to generate the CSS, so I added the tailwind-css tag as well.

> Almost the same issue I posted yesterday, and there I got a solution
> using CSS Anchor Positioning, which works but I’d like to avoid since
> it’s not fully supported across browsers yet.
https://stackoverflow.com/questions/79763537/how-to-make-a-pseudo-element-span-full-width-of-grid-container-but-align-with-sp

  [1]: https://play.tailwindcss.com/tPsmrjbz3u
  [2]: https://i.sstatic.net/JarKef2C.png
