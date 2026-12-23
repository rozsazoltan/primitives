# Stack Overflow Question 63977541 — Answers

- Question ID: 63977541
- Question title: Descenders of letters get cropped out when using -webkit-line-clamp with reduced line-height
- Question URL: https://stackoverflow.com/questions/63977541/descenders-of-letters-get-cropped-out-when-using-webkit-line-clamp-with-reduced
- Question author: No stupid questions
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79689030
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/63977541/descenders-of-letters-get-cropped-out-when-using-webkit-line-clamp-with-reduced/79689030#79689030
- Question author: No stupid questions

### Answer Markdown

### Why

The issue is caused by the popular `line-height: 1`. Since our chosen font has a large font-height, the actual space occupied by some lines remains visible when selected. The browser clips this incorrectly because it calculates the line height from the top instead of the bottom of the line, causing the bottom part to get cut off.

[![line-height: 1 - illustration][1]][1]

### Tailwind-related answer

Although the question isn't necessarily related to TailwindCSS, the issue often comes up when using the `line-clamp-*` utility there as well, so I thought I'd share an extended version, including how to override the default `line-clamp-*` utility:

* [How to truncate text in TailwindCSS?](https://stackoverflow.com/a/79547838/15167500)

Since in v4 this utility is available by default, all I need to do is extend the original utility - there's no need to repeat the default styling.

### `padding-bottom`

They suggested setting `padding-bottom here, which is indeed convincing. Although it's difficult to choose a value that works perfectly for every font size, there will still be some selection glitches.

[![`padding-bottom` with `line-clamp` - illustration][2]][2]

However, disregarding the space occupied during selection, this could be a great solution from `text-xs` to `text-9xl`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility line-clamp-* {
      padding-bottom: calc(0.2lh - 0.035em);
    }
    </style>

    <div class="max-w-lg mx-auto text-gray-700">
      <h2 class="text-xl font-bold mb-4">Line Clamp Example</h2>
      <p class="text-9xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-8xl line-clamp-1">
       gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-7xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-6xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-5xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-4xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-3xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-2xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-lg line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-md line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-sm line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-xs line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
    </div>

<!-- end snippet -->

### `line-height`

If want perfect `line-height` during text selection, there's only one thing can do: in the absence of a custom `line-height`, set it to `revert` instead of `1`. However, this increases the space the text occupies (due to the extra space visible above the text).

[![`line-height: revert` - illustration][3]][3]

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility line-clamp-* {
      line-height: var(--tw-leading, revert);
    }
    </style>

    <div class="max-w-lg mx-auto text-gray-700">
      <h2 class="text-xl font-bold mb-4">Line Clamp Example</h2>
      <p class="text-9xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-8xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-7xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-6xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-5xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-4xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-3xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-2xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-xl line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-lg line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-md line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-sm line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <p class="text-xs line-clamp-1">
        gjpqy - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
    </div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/HlPzXLZO.png
  [2]: https://i.sstatic.net/vrRhJro7.png
  [3]: https://i.sstatic.net/26wtRZQM.png
