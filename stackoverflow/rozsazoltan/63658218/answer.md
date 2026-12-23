# Stack Overflow Question 63658218 — Answers

- Question ID: 63658218
- Question title: Tailwind CSS backgroundImage doesn't work for me
- Question URL: https://stackoverflow.com/questions/63658218/tailwind-css-backgroundimage-doesnt-work-for-me
- Question author: MrPepper
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79837324
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/63658218/tailwind-css-backgroundimage-doesnt-work-for-me/79837324#79837324
- Question author: MrPepper

### Answer Markdown

### TailwindCSS v4

Starting from v4, the JS-based configuration has been removed, and in the CSS-first configuration you can pass along previous customizations within namespaces using `@theme`.

* https://github.com/tailwindlabs/tailwindcss/discussions/19020

I see that, similar to the `--background-color-*` namespace, there is also a `--background-image-*` namespace. These namespaces are undocumented.

* https://github.com/tailwindlabs/tailwindcss.com/issues/2329
* https://github.com/tailwindlabs/tailwindcss.com/pull/2178
* https://github.com/tailwindlabs/tailwindcss.com/pull/2247

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --background-image-orange-gradient: linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%);
      --background-image-logo: url('https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico');
    }
    </style>

    <div class="p-1 flex gap-1">
      <!-- Default bg-* utility with background-color property -->
      <div class="bg-orange-300 size-32 border-2"><!-- ... --></div>

      <!-- New bg-* utility with background-image property -->
      <div class="bg-logo size-32 border-2"><!-- ... --></div>
      <div class="bg-orange-gradient size-32 border-2"><!-- ... --></div>
    </div>

<!-- end snippet -->
