# Stack Overflow Question 79629110 — Answers

- Question ID: 79629110
- Question title: Livewire Flux and Tailwind list items
- Question URL: https://stackoverflow.com/questions/79629110/livewire-flux-and-tailwind-list-items
- Question author: Hardist
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79629119
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79629110/livewire-flux-and-tailwind-list-items/79629119#79629119
- Question author: Hardist

### Answer Markdown

TailwindCSS is working correctly. What you're missing is the default CSS styling. Disable Tailwind Preflight when import TailwindCSS v4.

* [Preflight](https://tailwindcss.com/docs/preflight) - TailwindCSS v4 Docs

The `@import "tailwindcss"` statement imports Preflight, which is designed to remove all default CSS styles from elements. If you want to skip this, you can do so by manually importing the individual parts of TailwindCSS and omitting Preflight:

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/FYl1HRsaoG?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @layer theme, base, components, utilities;
    @import "tailwindcss/theme.css" layer(theme);
    @import "tailwindcss/utilities.css" layer(utilities);
    </style>

    <div class="text-sm text-zinc-950 dark:text-white">
      <p>Hello, this is a test:</p>
      <ol>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ol>
      <p>And this is also a test:</p>
      <ul>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ul>
      <p>Does it work?</p>
    </div>

<!-- end snippet -->

Or restore the style of `ol` and `ul` lists like this:

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/Gk8RY0lSb9?file=css)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @layer base {
      ul,
      ol {
        list-style: revert;
        margin: revert; 
        padding-inline-start: revert;
      }

      li {
        margin: revert;
        padding: revert;
        display: list-item;
      }
    }
    </style>

    <div class="text-sm text-zinc-950 dark:text-white">
      <p>Hello, this is a test:</p>
      <ol>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ol>
      <p>And this is also a test:</p>
      <ul>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ul>
      <p>Does it work?</p>
    </div>

<!-- end snippet -->

Or you can use TailwindCSS list classes (note that padding and margin are reset in this case, so you may want to restore them):

* [Typography: `list-style-type`](https://tailwindcss.com/docs/list-style-type) - TailwindCSS v4 Docs
* [TailwindCSS v4 Playground](https://play.tailwindcss.com/2yck9PXNQI)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";
    </style>

    <div class="text-sm text-zinc-950 dark:text-white">
      <p>Hello, this is a test:</p>
      <ol class="list-decimal pl-[revert]">
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ol>
      <p>And this is also a test:</p>
      <ul class="list-disc pl-[revert]">
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ul>
      <p>Does it work?</p>
    </div>

<!-- end snippet -->
