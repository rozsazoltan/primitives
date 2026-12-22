# Stack Overflow Question 79609975 — Answers

- Question ID: 79609975
- Question title: box-shadow on safari vs chrome (using TailwindCSS v3's ring class)
- Question URL: https://stackoverflow.com/questions/79609975/box-shadow-on-safari-vs-chrome-using-tailwindcss-v3s-ring-class
- Question author: eskimo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79610124
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79609975/box-shadow-on-safari-vs-chrome-using-tailwindcss-v3s-ring-class/79610124#79610124
- Question author: eskimo

### Answer Markdown

The border radius, shadow, etc. are rendered by the browsers themselves. You don't have control over them. However, you can work around this by using an extra element (i.e. with pseudo-element) with a slightly larger border radius to ensure it always appears perfectly.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    body {
      @apply p-4 bg-stone-300;
    }
    </style>

    <div class="
      relative w-full max-w-xl min-h-32 mx-auto bg-white
      rounded-xl

      after:content-[''] after:absolute after:inset-0 after:-z-10
      after:shadow-xl after:ring-8 after:ring-white/30
      after:rounded-[.8rem]
    ">
      ...
    </div>

<!-- end snippet -->

**Note**: _I left out the unnecessary `fi-modal-window` (and dark variants) from the code and used `ring-8` by default. The border radius of the `::after` pseudo-element isn't perfectly accurate - I eyeballed a value somewhere between `xl` and `2xl` just for the sake of the example. The pseudo-element is the same size as the parent, just with a different `border-radius`._
