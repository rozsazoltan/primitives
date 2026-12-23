# Stack Overflow Question 79463817

- Question ID: 79463817
- Title: TailwindCSS `@utility` that takes several arbitrary values
- URL: https://stackoverflow.com/questions/79463817/tailwindcss-utility-that-takes-several-arbitrary-values
- Question author: David Deprost
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need to write a TailwindCSS utility that takes several arbitrary values.  
Specifically, I want a utility for adding a circular `clip-path` to an image. I was thinking about something like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility clipcirc-* {
      clip-path: circle(--value([percentage]) at --value([percentage]) --value([percentage]));
    }
    </style>

    <img class="clipcirc-[40%_50%_50%]" src="https://picsum.photos/200/200">

<!-- end snippet -->

which should then be invoked with e.g. `clipcirc-[40%_50%_50%]`, but it doesn't work.

I worked around this apparent limitation by splitting it into 3 distinct utilities like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility clipcirc-radius-* {
      --clip-circ-radius: --value([percentage]);
      clip-path: circle(var(--clip-circ-radius) at var(--clip-circ-x) var(--clip-circ-y));
    }
    @utility clipcirc-x-* {
      --clip-circ-x: --value([percentage]);
    }
    @utility clipcirc-y-* {
      --clip-circ-y: --value([percentage]);
    }
    </style>

    <img class="clipcirc-radius-[40%] clipcirc-x-[50%] clipcirc-y-[50%]" src="https://picsum.photos/200/200">

<!-- end snippet -->

which works when invoked with `clipcirc-radius-[40%] clipcirc-x-[50%] clipcirc-y-[50%]`.

However, I would much prefer having a single utility like the first implementation. Is there any way to accomplish this?
