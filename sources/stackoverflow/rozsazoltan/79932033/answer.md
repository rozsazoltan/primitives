# Stack Overflow Question 79932033 — Answers

- Question ID: 79932033
- Question title: Transition a `<dialog>` open with Tailwind CSS
- Question URL: https://stackoverflow.com/questions/79932033/transition-a-dialog-open-with-tailwind-css
- Question author: Andy E
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79932050
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79932033/transition-a-dialog-open-with-tailwind-css/79932050#79932050
- Question author: Andy E

### Answer Markdown

When opened, the `dialog` suddenly goes from `display: none` to a visible `open` state. `starting:open:*` defines the temporary starting state at that moment, while `open:*` defines the final state that the browser animates to.

So use `starting:open:translate-y-full starting:open:opacity-0` instead of `starting:translate-y-full starting:opacity-0`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss-browser/4.1.13/index.global.js"></script>

    <button commandfor="c1-modal" command="show-modal" class="p-2 border rounded-xl m-4">Show</button>

    <dialog
      closedby="any"
      class="
        border border-b-0 border-slate-200 bg-white rounded-t-xl bg-white p-6 shadow-2xl
        fixed inset-x-0 top-auto bottom-0 m-0 translate-y-full w-full max-w-none
        backdrop:bg-black/50
        
        transition-[translate,opacity,display,overlay] duration-200 ease-out transition-discrete
        backdrop:transition-opacity backdrop:duration-200
        
        translate-y-full opacity-0
        open:translate-y-0 open:opacity-100
        starting:open:translate-y-full starting:open:opacity-0
        
        backdrop:starting:opacity-0 backdrop:open:opacity-100
      "
      id="c1-modal"
    >
      <div class="text-text-primary-light dark:text-text-primary-dark flex justify-between">
        <h2 class="text-2xl">Hello there</h2>
        <button command="close" commandfor="c1-modal">
          <span aria-hidden="true" class="material-symbols-outlined text-2xl">close</span>
        </button>
      </div>
    </dialog>

<!-- end snippet -->
