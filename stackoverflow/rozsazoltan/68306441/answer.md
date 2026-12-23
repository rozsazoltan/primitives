# Stack Overflow Question 68306441 — Answers

- Question ID: 68306441
- Question title: Fade/transition tailwind class to something else over certain amount of time?
- Question URL: https://stackoverflow.com/questions/68306441/fade-transition-tailwind-class-to-something-else-over-certain-amount-of-time
- Question author: SeaBass
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79544897
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68306441/fade-transition-tailwind-class-to-something-else-over-certain-amount-of-time/79544897#79544897
- Question author: SeaBass

### Answer Markdown

In TailwindCSS v4, the solution is fundamentally similar to before, but due to the new CSS-first configuration, you can now achieve this using the `@theme` directive and the default `var()` function in CSS:

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [`var()` CSS function](https://developer.mozilla.org/en-US/docs/Web/CSS/var) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function toggleAnimation() {
      const box = document.getElementById("box")

      if (box.classList.contains("animate-fade-in")) {
        box.classList.remove("animate-fade-in")
        box.classList.add("animate-fade-out")
      } else {
        box.classList.remove("animate-fade-out")
        box.classList.add("animate-fade-in")
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --animate-fade-in: fade-in 1s ease-in-out forwards;
      --animate-fade-out: fade-out 1s ease-in-out forwards;

      @keyframes fade-in {
        0% {
          background-color: transparent;
        }
        100% {
          background-color: var(--color-red-300);
        }
      }

      @keyframes fade-out {
        0% {
          background-color: var(--color-red-300);
        }
        100% {
          background-color: transparent;
        }
      }
    }
    </style>

    <div id="box" class="p-6 animate-fade-in">
      Example
    </div>

    <button onclick="toggleAnimation()" class="cursor-pointer p-2 bg-blue-500 hover:bg-blue-800 text-white rounded-lg">
      Toggle Fade
    </button>

<!-- end snippet -->
