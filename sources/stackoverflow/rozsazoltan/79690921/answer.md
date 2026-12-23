# Stack Overflow Question 79690921 — Answers

- Question ID: 79690921
- Question title: `backgroundImage` in tailwind.config.js not working after upgrade to TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79690921/backgroundimage-in-tailwind-config-js-not-working-after-upgrade-to-tailwindcss
- Question author: Chidimma Nworah
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79727493
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79690921/backgroundimage-in-tailwind-config-js-not-working-after-upgrade-to-tailwindcss/79727493#79727493
- Question author: Chidimma Nworah

### Answer Markdown

### Update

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

### Original

Basically, [@Wongjn has already explained everything](https://stackoverflow.com/a/79690928/15167500). In v4, there's potentially a way to introduce custom namespaces within `@theme`, which requires declaring special `@utility` rules.

If we make sure there's no duplication between things like `--color-*` and `--bg-image-*`  -for example, ignore `--color-brand` with `--bg-image-brand` - then it becomes easy to infer and create a shorter `bg-*` utility as well.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --bg-image-orange-gradient: linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%);
      --bg-image-logo: url('https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico');
    }

    @utility bg-* {
      background-image: --value(--bg-image-*);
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

Because if both exist, they would both be applied when using `bg-brand`, which might not produce the expected result. If you're concerned about accidentally using identical names, you can separate the background images by naming the utility something other than `bg-*`, such as `bgi-*` or `bg-image-*`. The utility name is independent of the namespace.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --bg-image-orange-gradient: linear-gradient(0deg, rgba(255, 85, 0, 1) 0%, rgba(250, 180, 122, 1) 100%);
      --bg-image-logo: url('https://cdn.sstatic.net/Sites/stackoverflow/Img/favicon.ico');
    }

    /* bgi-* alias for bg image */
    @utility bgi-* {
      background-image: --value(--bg-image-*);
    }
    </style>

    <div class="p-1 flex gap-1">
      <!-- Default bg-* utility with background-color property -->
      <div class="bg-orange-300 size-32 border-2"><!-- ... --></div>

      <!-- New bgi-* utility with background-image property -->
      <div class="bgi-logo size-32 border-2"><!-- ... --></div>
      <div class="bgi-orange-gradient size-32 border-2"><!-- ... --></div>
    </div>

<!-- end snippet -->
