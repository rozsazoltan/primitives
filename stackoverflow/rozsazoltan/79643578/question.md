# Stack Overflow Question 79643578

- Question ID: 79643578
- Title: How can I apply @starting-style formatting to a dialog element using only classes?
- URL: https://stackoverflow.com/questions/79643578/how-can-i-apply-starting-style-formatting-to-a-dialog-element-using-only-classe
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I would like to implement the following native CSS code using Tailwind CSS:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    dialog {
      border: unset;
      border-radius: 1.25rem;

      &,
      &::backdrop {
        opacity: 0;
        transition: all 0.15s;
      }
      &::backdrop {
        background-color: black;
      }
      
      /* Open */
      opacity: 1;
      &::backdrop {
        opacity: 0.5;
      }

      /* Close */
      @starting-style {
        &,
        &::backdrop {
          opacity: 0;
        }
      }
    }

<!-- language: lang-html -->

    <button commandfor="my-dialog" command="show-modal">Open Dialog</button>

    <dialog id="my-dialog">
      <p>Hello World</p>
      <button commandfor="my-dialog" command="close">Close</button>
    </dialog>

<!-- end snippet -->

But by default, I can only do it in CSS using the at-rule.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    dialog {
      /* Close */
      @starting-style {
        &,
        &::backdrop {
          opacity: 0;
        }
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <button
      commandfor="my-dialog" command="show-modal"
      class="py-1 px-2 rounded-md bg-sky-500 text-white"
    >Open Dialog</button>

    <dialog
      id="my-dialog"
      class="
        opacity-100 [::backdrop]:opacity-50 [&,&::backdrop]:transition-all [&,&::backdrop]:duration-300
        fixed top-1/2 left-1/2 -translate-1/2
        space-y-2 py-2 px-4 rounded-lg [::backdrop]:bg-black
      "
    >
      <p>Hello World</p>
      <button
        commandfor="my-dialog" command="close"
        class="py-1 px-2 rounded-md bg-sky-500 text-white"
      >Close</button>
    </dialog>

<!-- end snippet -->

But I don't want to use CSS.
