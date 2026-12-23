# Stack Overflow Question 79545902 — Answers

- Question ID: 79545902
- Question title: Flyonui (Tailwindcss) collapse-open:rotate-180 not work
- Question URL: https://stackoverflow.com/questions/79545902/flyonui-tailwindcss-collapse-openrotate-180-not-work
- Question author: mabu95
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79546077
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79545902/flyonui-tailwindcss-collapse-openrotate-180-not-work/79546077#79546077
- Question author: mabu95

### Answer Markdown

### Problem: SASS using with TailwindCSS v4 not supported

TailwindCSS v4 does not support Sass, Less and Stylus preprocessors:
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus) - TailwindCSS v4 Docs
* [`tailwindlabs/tailwindcss` #15716 by Robin Malfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub
* [`tailwindlabs/tailwindcss` #16793 by Philipp Spiess:<br>TailwindCSS v4 why ignores .scss files](https://github.com/tailwindlabs/tailwindcss/discussions/16793#discussioncomment-12311565) - GitHub

### Alternative #1 - Use TailwindCSS v3 with FlyonUI v1 and SASS

If you want to get past the issue with minimal effort, you can use SASS with TailwindCSS v3, which also allows you to use FlyonUI v1.

```none
npm install tailwindcss@3 postcss autoprefixer
npm install -D flyonui@1
```

* [How to install TailwindCSS v3 with Laravel](https://v3.tailwindcss.com/docs/guides/laravel) - TailwindCSS v3 Docs
* [How to install FlyonUI v1 with TailwindCSS v3](https://flyonui.com/v1/docs/getting-started/quick-start) - FlyonUI v1 Docs

### Alternative #2 - Use TailwindCSS v4 with FlyonUI v2 without SASS

If you can continue your project without SASS, it might be worth considering removing it. TailwindCSS, with the help of LightningCSS, aims to be a standalone replacement for Sass, Less, or Stylus preprocessors.

* [How to install TailwindCSS v4 with Laravel without SASS](https://tailwindcss.com/docs/installation/framework-guides/laravel/vite) - TailwindCSS v4 Docs
* [How to install FlyonUI v2 with TailwindCSS v4](https://flyonui.com/docs/getting-started/quick-start) - FlyonUI v2 Docs

Your code snippet working successfully without SASS:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* SOURCE: https://icon-sets.iconify.design/tabler/?icon-filter=chevron-down&keyword=tabler */
    /* @iconify/tailwind4 does not added for this example */
    /* added chevron-down manually here */
    .icon-\[tabler--chevron-down\] {
      display: inline-block;
      width: 24px;
      height: 24px;
      --svg: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='none' stroke='%23000' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='m6 9l6 6l6-6'/%3E%3C/svg%3E");
      background-color: currentColor;
      -webkit-mask-image: var(--svg);
      mask-image: var(--svg);
      -webkit-mask-repeat: no-repeat;
      mask-repeat: no-repeat;
      -webkit-mask-size: 100% 100%;
      mask-size: 100% 100%;
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <script src="https://cdn.jsdelivr.net/npm/flyonui@2.0.0/dist/collapse.js"></script>
    <link href="https://cdn.jsdelivr.net/npm/flyonui@2.0.0/flyonui.min.css" rel="stylesheet">

    <button type="button" class="collapse-toggle btn btn-primary" id="basic-collapse" aria-expanded="false" aria-controls="basic-collapse-heading" data-collapse="#basic-collapse-heading">
      Collapse
      
      <span class="icon-[tabler--chevron-down] collapse-open:rotate-180 size-4"></span>
    </button>

    <div id="basic-collapse-heading" class="collapse hidden w-full overflow-hidden transition-[height] duration-300" aria-labelledby="basic-collapse">
      <div class="border-base-content/25 mt-3 rounded-md border p-3">
        <p class="text-base-content/80">
          The collapsible body remains concealed by default until the collapse plugin dynamically adds specific classes. These classes are instrumental in styling each element, dictating the overall appearance, and managing visibility through CSS transitions.
        </p>
      </div>
    </div>

<!-- end snippet -->
