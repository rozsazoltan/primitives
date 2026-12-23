# Stack Overflow Question 79932033

- Question ID: 79932033
- Title: Transition a `<dialog>` open with Tailwind CSS
- URL: https://stackoverflow.com/questions/79932033/transition-a-dialog-open-with-tailwind-css
- Question author: Andy E
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want to transition a modal `<dialog>` element when it is opened by sliding it onto the screen. However, I can only get it to transition out, and not in. I've read the section on MDN for [animating dialogs](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog#animating_dialogs) and think I'm following it correctly, but perhaps I'm missing something.

Here's the snippet:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss-browser/4.1.13/index.global.js"></script>
    <button commandfor="c1-modal" command="show-modal" class="p-2 border rounded-xl m-4">Show</button>
    <dialog closedby="any" class="border border-b-0 border-slate-200 bg-white fixed inset-x-0 top-auto bottom-0 m-0 translate-y-full w-full max-w-none rounded-t-xl bg-white p-6 shadow-2xl transition-[translate,opacity,display,overlay] duration-200 ease-out transition-discrete open:translate-y-0 open:opacity-100 starting:translate-y-full starting:opacity-0 backdrop:bg-black/50 backdrop:transition-opacity backdrop:duration-200 backdrop:starting:opacity-0 backdrop:open:opacity-100" id="c1-modal">
      <div class="text-text-primary-light dark:text-text-primary-dark flex justify-between">
        <h2 class="text-2xl">Hello there</h2>
        <button command="close" commandfor="c1-modal">
          <span aria-hidden="true" class="material-symbols-outlined text-2xl"
            >close</span
          ><!---->
        </button>
      </div>
    </dialog>

<!-- end snippet -->
