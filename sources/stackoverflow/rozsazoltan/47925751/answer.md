# Stack Overflow Question 47925751 — Answers

- Question ID: 47925751
- Question title: How to fill the height of the viewport with tailwind css
- Question URL: https://stackoverflow.com/questions/47925751/how-to-fill-the-height-of-the-viewport-with-tailwind-css
- Question author: bencarter78
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79842784
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/47925751/how-to-fill-the-height-of-the-viewport-with-tailwind-css/79842784#79842784
- Question author: bencarter78

### Answer Markdown

## Use `dvh`, `lvh` or `svh` values instead of `vh`

Although [NitinJadhav mentions](https://stackoverflow.com/a/49993773/15167500) `h-screen`, it is important to note that especially from v4 onward (which targets baseline 2023 browsers), the `dvh`, `svh`, and `lvh` values are already available for all visitors. Instead of `vh`, it is better to use one of these dynamic values.

Which one you need depends on your goal. If you want the element to fill the full screen again when the browser's disappearing header hides, then `dvh` is the winner. If you do not want the element to stretch further when the disappearing header hides, then use `svh` instead.

> |[`h-svh`](https://tailwindcss.com/docs/height#matching-small-viewport)|[`h-lvh`](https://tailwindcss.com/docs/height#matching-large-viewport)|[`h-dvh`](https://tailwindcss.com/docs/height#matching-dynamic-viewport)|
> |---|---|---|
> |It automatically subtracts the browser's top bar height from the 100vh, even when it's not visible.|It automatically maintains the full height including the browser's top bar, even when the top bar is visible.|It automatically switches the height to `svh` or `lvh` depending on whether the browser's top bar is visible.|
> |[![h-svh][1]][1]|[![h-lvh][2]][2]|[![h-dvh][3]][3]|

* [Tailwind CSS height screen in mobile browser](https://stackoverflow.com/a/79026335/15167500)
* [Overflow: auto; content not scrollable in mobile landscape view](https://stackoverflow.com/a/79606487/15167500)

### `h-dvh` or `h-lvh` or `h-svh` utilities

Starting from v3.4.0 by [PR #11317](https://github.com/tailwindlabs/tailwindcss/pull/11317), utilities for these are available under the names `h-dvh`, `h-lvh`, and `h-svh`. Before that, you could use them as arbitrary values: `h-[100dvh]` or `h-[100lvh]` or `h-[100svh]`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="h-dvh flex items-stretch bg-sky-300">
      <div class="flex-1 bg-amber-100 text-center px-4 py-2 m-2">1</div>
      <div class="flex-1 bg-amber-200 text-center px-4 py-2 m-2">2</div>
      <div class="flex-1 bg-amber-300 text-center px-4 py-2 m-2">3</div>
    </div>

<!-- end snippet -->

### `min-h-dvh` or `min-h-lvh` or `min-h-svh` utilities

If the content might not fit in this area, it is better to use the `min-h-dvh` (or `min-h-lvh` or `min-h-svh`) utility:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="min-h-dvh flex items-stretch bg-sky-300">
      <div class="flex-1 bg-amber-100 text-center px-4 py-2 m-2 overflow-auto">
        <p class="h-[150vh] bg-emerald-300">1</p>
      </div>
      <div class="flex-1 bg-amber-200 text-center px-4 py-2 m-2">2</div>
      <div class="flex-1 bg-amber-300 text-center px-4 py-2 m-2">3</div>
    </div>

<!-- end snippet -->

### `max-h-dvh` or `max-h-lvh` or `max-h-svh` utilities

It may happen that you do not want the height to grow with the content. In that case, instead of `min-h-*` you can use `max-h-*` utilities to cap the height and enable scrolling on the element with `overflow-auto`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-h-dvh flex items-stretch bg-sky-300">
      <div class="flex-1 bg-amber-100 text-center px-4 py-2 m-2 overflow-auto">
        <p class="h-[150vh] bg-emerald-300">1</p>
      </div>
      <div class="flex-1 bg-amber-200 text-center px-4 py-2 m-2">2</div>
      <div class="flex-1 bg-amber-300 text-center px-4 py-2 m-2">3</div>
    </div>

<!-- end snippet -->

**Note**: _Flex is a bad example in this case, because flex sets its height based on the tallest child, regardless of the max-height restriction. That's why I had to limit the child's height. Without flex, however, overflow works correctly alongside max-h-dvh._

### Backwards compatibility for older browsers

In v4 this is no longer a problem, because the entire compiled CSS assumes it will run on at least baseline 2023-compatible browsers. However, in v3.4 it can come as an unexpected surprise if the visitor's browser does not support the dvh, lvh, and svh values. In such cases - and even in v4 if you want to be safe - you can prepare a fallback by setting 100vh as a backup value. I explained this in more detail in another question:

* [Tailwind CSS fallback for new screen length types such as "lvh", "svh"](https://stackoverflow.com/a/78998325/15167500)


  [1]: https://i.sstatic.net/WxAmAnAw.gif
  [2]: https://i.sstatic.net/yaWvqV0w.gif
  [3]: https://i.sstatic.net/kZprkT6b.gif
