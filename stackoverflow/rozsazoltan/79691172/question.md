# Stack Overflow Question 79691172

- Question ID: 79691172
- Title: How can I use the -webkit-text-stroke setting similarly to the stroke-* utility?
- URL: https://stackoverflow.com/questions/79691172/how-can-i-use-the-webkit-text-stroke-setting-similarly-to-the-stroke-utility
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In TailwindCSS there's a `stroke-*` utility that allows me to set both width and color. For colors, it can use the color palette.

* https://tailwindcss.com/docs/stroke

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p class="
      m-4 flex items-baseline gap-4 text-6xl
      stroke-sky-500 stroke-4
    ">
      <svg class="h-10" viewBox="0 0 48 40" fill="none">
        <path d="M1 13C1 10.2386 3.23858 8 6 8H13.4914C14.3844 8 15.1691 7.40805 15.4144 6.54944L16.5856 2.45056C16.8309 1.59196 17.6156 1 18.5086 1H29.4914C30.3844 1 31.1691 1.59195 31.4144 2.45056L32.5856 6.54944C32.8309 7.40804 33.6156 8 34.5086 8H42C44.7614 8 47 10.2386 47 13V34C47 36.7614 44.7614 39 42 39H6C3.23858 39 1 36.7614 1 34V13Z" stroke-width="2"></path>
        <circle cx="24" cy="23" r="9" stroke-width="2"></circle>
      </svg>
      Hello world!
    </p>

    <p class="
      m-4 flex items-baseline gap-4 text-6xl text-transparent
      stroke-sky-500 stroke-4
    ">
      <svg class="h-10" viewBox="0 0 48 40" fill="none">
        <path d="M1 13C1 10.2386 3.23858 8 6 8H13.4914C14.3844 8 15.1691 7.40805 15.4144 6.54944L16.5856 2.45056C16.8309 1.59196 17.6156 1 18.5086 1H29.4914C30.3844 1 31.1691 1.59195 31.4144 2.45056L32.5856 6.54944C32.8309 7.40804 33.6156 8 34.5086 8H42C44.7614 8 47 10.2386 47 13V34C47 36.7614 44.7614 39 42 39H6C3.23858 39 1 36.7614 1 34V13Z" stroke-width="2"></path>
        <circle cx="24" cy="23" r="9" stroke-width="2"></circle>
      </svg>
      Hello world!
    </p>

<!-- end snippet -->

I see that `-webkit-text-stroke` doesn't support this configuration. How can I extend it?

* https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-text-stroke - avaliable since April 2017
* https://tailwindcss.com/docs/compatibility#browser-support - v4 supports browsers released from ~ March 2023

Although I have the option to use an arbitrary value, it seems a bit complicated if I want to reuse it.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <p class="
      text-6xl
      [-webkit-text-stroke-color:var(--color-sky-500)] [-webkit-text-stroke-width:2px]
    ">
      Hello world!
    </p>

    <p class="
      text-6xl text-transparent
      [-webkit-text-stroke-color:var(--color-sky-500)] [-webkit-text-stroke-width:2px]
    ">
      Hello world!
    </p>

<!-- end snippet -->

Although I could write a utility, I would need to handle both the color and the width. I want to manage them together in a single utility, not separately as `text-stroke-width-*` and `text-stroke-color-*`, but rather as `text-stroke-*`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility text-stroke-width-* {
      -webkit-text-stroke-width: calc(--value(integer) * 0.5px);
    }

    @utility text-stroke-color-* {
      -webkit-text-stroke-color: --value(--color-*);
    }
    </style>

    <p class="
      text-6xl
      text-stroke-color-sky-500 text-stroke-width-4
    ">
      Hello world!
    </p>

    <p class="
      text-6xl text-transparent
      text-stroke-color-sky-500 text-stroke-width-4
    ">
      Hello world!
    </p>

<!-- end snippet -->
