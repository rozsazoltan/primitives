# Stack Overflow Question 15844868 — Answers

- Question ID: 15844868
- Question title: Can I make a textarea grow with text to a max height?
- Question URL: https://stackoverflow.com/questions/15844868/can-i-make-a-textarea-grow-with-text-to-a-max-height
- Question author: Darkenwolf
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79508708
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/15844868/can-i-make-a-textarea-grow-with-text-to-a-max-height/79508708#79508708
- Question author: Darkenwolf

### Answer Markdown

Basically, [Baro's solution](https://stackoverflow.com/a/68467618/15167500) caught my attention. It works well when we expand the textarea, but when we start reducing the value, it doesn't shrink back to its original size.

Also, it's worth setting the initial number of rows to `1` if we want to create the textarea, for example, for a chat.

In order for the textarea to regain its shrinking size, before setting the `scrollHeight`, a trick is to give the textarea an `auto` height, so its height will immediately update to match the current content's maximum.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.addEventListener("DOMContentLoaded", function () {
      const textarea = document.getElementById("prompt__input");
      
      // Update height to scrollHeight
      function updateHeight() {
        textarea.style.height = `auto`; /* for can reset height */
        textarea.style.height = `${textarea.scrollHeight}px`;
      }

      textarea.addEventListener("input", updateHeight);
      updateHeight();
    });

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <footer
      class="fixed bottom-0 left-1/2 w-full max-w-4xl -translate-x-1/2 transform bg-white shadow-[0_0_40px_40px_rgba(255,255,255,1)]"
    >
      <div
        class="mx-6 mb-6 flex h-fit flex-none items-center justify-between gap-x-2 rounded-lg border border-gray-200 bg-white py-3 pr-2 pl-4 shadow-sm"
      >
        <textarea
          class="w-full min-h-[24px] max-h-[240px] h-auto resize-none border-none text-base outline-0 placeholder:text-gray-400"
          id="prompt__input"
          type="text"
          name="message"
          placeholder="Comment puis-je vous aider ?"
          rows="1"
        ></textarea>
        <button
          class="h-8 cursor-pointer px-3 text-xl font-black hover:rounded-lg hover:bg-gray-100 disabled:cursor-progress disabled:border-stone-200 disabled:text-stone-400"
          id="prompt__submit"
          type="button"
        >
          <svg
            class="fill-gray-600"
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 16 16"
            width="22"
            height="22"
          >
            <path
              d="M.989 8 .064 2.68a1.342 1.342 0 0 1 1.85-1.462l13.402 5.744a1.13 1.13 0 0 1 0 2.076L1.913 14.782a1.343 1.343 0 0 1-1.85-1.463L.99 8Zm.603-5.288L2.38 7.25h4.87a.75.75 0 0 1 0 1.5H2.38l-.788 4.538L13.929 8Z"
            ></path>
          </svg>
        </button>
      </div>
    </footer>

<!-- end snippet -->

The issue I originally wrote the `field-sizing` alternative for was a TailwindCSS question.

* Source: [Why a textarea is 1-line on desktop and 2-line on Safari?](https://stackoverflow.com/a/79508454/15167500) - StackOverflow

Apologies for the example being written in TailwindCSS instead of native CSS. Here are the settings you need to know for the textarea in native CSS:
```css
.w-full {
  width: 100%;
}
.h-auto {
  height: auto;
}
.max-h-\[240px\] {
  max-height: 240px;
}
.min-h-\[24px\] {
  min-height: 24px;
}
```

But actually, the key part is the JavaScript height update.
