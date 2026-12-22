# Stack Overflow Question 77984200 — Answers

- Question ID: 77984200
- Question title: Why is there an error when passing an object consisting of a file path to the image and setting in bg-[url()] tailwindcss?
- Question URL: https://stackoverflow.com/questions/77984200/why-is-there-an-error-when-passing-an-object-consisting-of-a-file-path-to-the-im
- Question author: MoosaZK
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79543088
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77984200/why-is-there-an-error-when-passing-an-object-consisting-of-a-file-path-to-the-im/79543088#79543088
- Question author: MoosaZK

### Answer Markdown

Wongjn has given up everything. Follow [his answer](https://stackoverflow.com/a/77984275/15167500). In addition, I would like to note that if you want to add dynamically changing parameters, you can use CSS variables. CSS variables are fixed in CSS, but their values can be manipulated externally.

### TailwindCSS v4

Starting from TailwindCSS v4, you can even do this inline using the `bg-(type:--variable-name)` format.

* [Variables in arbitrary values<br>- use new `bg-(--variable-name)` instead of `bg-[var(--variableName)]`](https://tailwindcss.com/docs/upgrade-guide#variables-in-arbitrary-values)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let randomId = 0;
    function changeBackground() {
      document.documentElement.style.setProperty(
        '--background-image',
        `url(https://picsum.photos/300/100?${randomId})`,
      );
      randomId++;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style>
    :root {
      --background-image: url('https://picsum.photos/300/100');
    }
    </style>

    <div class="bg-(image:--background-image) h-screen w-screen">
      <button onclick="changeBackground()" class="cursor-pointer bg-blue-500 hover:bg-blue-800 text-white px-4 py-2 rounded-md">Change Background</button>
    </div>

<!-- end snippet -->

### TailwindCSS v3

In v3, however, only the `bg-[...]` format exists, so you can write it as `bg-[image:var(--background-image)]`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    let randomId = 0;
    function changeBackground() {
      document.documentElement.style.setProperty(
        '--background-image',
        `url(https://picsum.photos/300/100?${randomId})`,
      );
      randomId++;
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style>
    :root {
      --background-image: url('https://picsum.photos/300/100');
    }
    </style>

    <div class="bg-[image:var(--background-image)] h-screen w-screen">
      <button onclick="changeBackground()" class="cursor-pointer bg-blue-500 hover:bg-blue-800 text-white px-4 py-2 rounded-md">Change Background</button>
    </div>

<!-- end snippet -->
