# Stack Overflow Question 71591077 — Answers

- Question ID: 71591077
- Question title: How to make page adaptive in tailwind?
- Question URL: https://stackoverflow.com/questions/71591077/how-to-make-page-adaptive-in-tailwind
- Question author: user18206178
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79868674
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71591077/how-to-make-page-adaptive-in-tailwind/79868674#79868674
- Question author: user18206178

### Answer Markdown

If a new global property would only be needed for this single case, I wouldn't add one. Instead, I would use an arbitrary value for a one-off situation:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="relative w-[632px] h-[1280px] bg-sky-50">
      <div class="grid grid-cols-[50%_50%]">
        <div><label>Name</label><input></div>
        <div><label>Second Name</label><input></div>
      </div>
    </div>

<!-- end snippet -->

TailwindCSS includes Preflight for CSS resetting, so the reproduction isn't 100% identical, but the key point is with `w-[632px]`. Just like the `grid-cols-*` utility, you can also assign a custom `50%_50%` value.

If you need `632px` globally for `width`, `height`, `padding`, `margin`, etc., you can add it using the `--spacing-*` namespace. In this case, `w-*`, `h-*`, `p-*`, `m-*`, and other spacing utilities will also have access to it.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --spacing-custom: 632px;
    }
    </style>

    <div class="relative w-custom h-custom bg-sky-50">
      <div class="grid grid-cols-[50%_50%]">
        <div><label>Name</label><input></div>
        <div><label>Second Name</label><input></div>
      </div>
    </div>

<!-- end snippet -->

If you only need it for `width` property, an undocumented `--width-*` namespace is also available:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --width-custom: 632px;
    }
    </style>

    <div class="relative w-custom h-[1280px] bg-sky-50">
      <div class="grid grid-cols-[50%_50%]">
        <div><label>Name</label><input></div>
        <div><label>Second Name</label><input></div>
      </div>
    </div>

<!-- end snippet -->

I have listed additional old v3 property - v4 namespace pairs here:
* [Which TailwindCSS v4 namespace matches a given TailwindCSS v3's theme keys?](https://github.com/tailwindlabs/tailwindcss/discussions/19020)

**Note**: _Considering that v4 was released a year ago, I did not include a separate v3 answer._
