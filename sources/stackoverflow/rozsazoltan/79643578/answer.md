# Stack Overflow Question 79643578 — Answers

- Question ID: 79643578
- Question title: How can I apply @starting-style formatting to a dialog element using only classes?
- Question URL: https://stackoverflow.com/questions/79643578/how-can-i-apply-starting-style-formatting-to-a-dialog-element-using-only-classe
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79643579
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79643578/how-can-i-apply-starting-style-formatting-to-a-dialog-element-using-only-classe/79643579#79643579
- Question author: rozsazoltan

### Answer Markdown

* [`@starting-style` support](https://tailwindcss.com/blog/tailwindcss-v4#starting-style-support)
* [`tailwindlabs/tailwindcss` PR #13329 - Add variant for `@starting-style`](https://github.com/tailwindlabs/tailwindcss/pull/13329)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <button
      commandfor="my-dialog" command="show-modal"
      class="py-1 px-2 rounded-md bg-sky-500 text-white"
    >Open Dialog</button>

    <dialog
      id="my-dialog"
      class="
        starting:[&,&::backdrop]:opacity-0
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

**Note**: _It's important to note, however, that the `@starting-style` at-rule is part of the 2024 baseline. Therefore, alongside the default minimum browser support defined by TailwindCSS, you must also take into account the minimum browser versions required for `@starting-style` support._

* [Compatibility: Browser support](https://tailwindcss.com/docs/compatibility#browser-support) - TailwindCSS v4 Docs
* [`@starting-style` browser support](https://caniuse.com/mdn-css_at-rules_starting-style) - Can I Use?

|TailwindCSS v4|with `@starting-style`|
|---|---|
|Chrome 111|Chrome 117|
|Safari 16.4|Safari 17.5|
|Firefox 128|Firefox 129|
