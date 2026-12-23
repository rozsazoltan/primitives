# Stack Overflow Question 76363799 — Answers

- Question ID: 76363799
- Question title: Can I apply multiple classes to children at once in TailwindCSS
- Question URL: https://stackoverflow.com/questions/76363799/can-i-apply-multiple-classes-to-children-at-once-in-tailwindcss
- Question author: ok i
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79426610
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76363799/can-i-apply-multiple-classes-to-children-at-once-in-tailwindcss/79426610#79426610
- Question author: ok i

### Answer Markdown

Starting from TailwindCSS v4, use the [`@variant`](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants) directive in CSS-first configuration:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .my-container {
      @variant [& > button] {
        @apply block bg-blue-300 cursor-pointer transition;
        
        @variant hover {
          @apply bg-blue-500;
        }
      }
    }
    </style>

    <div class="my-container">
      <button>First Button</button>
      <button>Second Button</button>
      <button>Third Button</button>
    </div>

<!-- end snippet -->

You can also give these custom variants unique names and reference them that way using the [`@custom-variants`](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) directive:

* [How to access all the direct children of a div in TailwindCSS v4?](https://stackoverflow.com/a/79426418/15167500) - more examples

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant sub-buttons (& > button);

    .my-container {
      @variant sub-buttons {
        @apply block bg-blue-300 cursor-pointer transition;
        
        @variant hover {
          @apply bg-blue-500;
        }
      }
    }
    </style>

    <div class="my-container">
      <button>First Button</button>
      <button>Second Button</button>
      <button>Third Button</button>
    </div>

<!-- end snippet -->
