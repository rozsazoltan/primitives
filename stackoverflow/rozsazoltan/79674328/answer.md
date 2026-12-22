# Stack Overflow Question 79674328 — Answers

- Question ID: 79674328
- Question title: How does Tailwind support writing-mode?
- Question URL: https://stackoverflow.com/questions/79674328/how-does-tailwind-support-writing-mode
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79674329
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79674328/how-does-tailwind-support-writing-mode/79674329#79674329
- Question author: rozsazoltan

### Answer Markdown

Although it would indeed be consistent based on browser support, the current release doesn't include utilities for `writing-mode`. However, you can easily add them yourself using the `@utility` directive.

* [Tailwind Playground](https://play.tailwindcss.com/mo6gw82l1F?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @utility writing-* {
      writing-mode: --value('horizontal-tb', 'vertical-lr', 'vertical-rl', 'sideways-lr', 'sideways-rl');
    }
    </style>

    <div class="grid grid-cols-2 gap-1">
      <div class="writing-horizontal-tb col-span-2 bg-green-300 p-1">Example</div>
      <div class="writing-vertical-lr bg-sky-300 p-1">Example</div>
      <div class="writing-vertical-rl bg-sky-300 p-1">Example</div>
      <div class="writing-sideways-lr bg-orange-300 p-1">Example</div>
      <div class="writing-sideways-rl bg-orange-300 p-1">Example</div>
    </div>

<!-- end snippet -->

In fact, you can even customize the utility names by introducing your own custom namespace via `@theme`:

* [Tailwind Playground](https://play.tailwindcss.com/dBQ9Z3YUqL?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      --writing-normal: horizontal-tb;
      --writing-vertical: vertical-lr;
      --writing-vertical-reverse: vertical-rl;
      --writing-sideways: sideways-lr;
      --writing-sideways-reverse: sideways-rl;
    }

    @utility writing-* {
      writing-mode: --value(--writing-*);
    }
    </style>

    <div class="grid grid-cols-2 gap-1">
      <div class="writing-normal col-span-2 bg-green-300 p-1">Example</div>
      <div class="writing-vertical bg-sky-300 p-1">Example</div>
      <div class="writing-vertical-reverse bg-sky-300 p-1">Example</div>
      <div class="writing-sideways bg-orange-300 p-1">Example</div>
      <div class="writing-sideways-reverse bg-orange-300 p-1">Example</div>
    </div>

<!-- end snippet -->
