# Stack Overflow Question 68858782 — Answers

- Question ID: 68858782
- Question title: Creating a Bootstrap-like grid system in TailwindCSS
- Question URL: https://stackoverflow.com/questions/68858782/creating-a-bootstrap-like-grid-system-in-tailwindcss
- Question author: Osama Mohammed
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79632406
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68858782/creating-a-bootstrap-like-grid-system-in-tailwindcss/79632406#79632406
- Question author: Osama Mohammed

### Answer Markdown

In both TailwindCSS v3 and v4, it is possible to declare utilities. Since January 2025, I will demonstrate the example in stable v4 using CSS-first configuration.

* [Grid system](https://getbootstrap.com/docs/5.0/layout/grid/) - Bootstrap v5 Docs
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utility](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities) - TailwindCSS v4 Docs

In TailwindCSS v4, there is a native `@container` container system, so I use this as a base and extend it further with `row` and `col-*` utilities.

* [What are container queries?](https://tailwindcss.com/docs/responsive-design#what-are-container-queries) - TailwindCSS v4 Docs

I ended up adding 3 utilities. The first defines the `row`, with 12 columns (`--col-num`) by default. The next, the `cols-*` class, extends the `row` and allows easily overriding the number of columns (`--col-num`) to any desired value. The third utility is the `col-*`, which is applied to individual children inside the `row`.

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/E0zBMcNNpq)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility row {
      --col-num: 12;
      display: flex;
      flex-wrap: wrap;
    }
    @utility cols-* {
      &.row {
        --col-num: --value(integer);
      }
    }
    @utility col-* {
      &:where(.row > *) {
        flex: 0 0 calc((100% / var(--col-num)) * --value(integer));
        max-width: calc((100% / var(--col-num)) * --value(integer));
        padding: 0 calc(var(--spacing) * 2);
      }
    }
    </style>

    <div class="@container space-y-4">
      Example with "row" where col-num will 12 by default
      <div class="row">
         <div class="col-12 bg-blue-600">Header</div>
         <div class="col-3 bg-blue-500">col-3</div>
         <div class="col-3 bg-blue-400">col-3</div>
         <div class="col-3 bg-blue-300">col-3</div>
         <div class="col-3 bg-blue-200">col-3</div>
         <div class="col-12 bg-blue-100">Footer</div>
      </div>
      
      Example with "row cols-6"
      <div class="row cols-6">
         <div class="col-12 bg-green-600">Header</div>
         <div class="col-3 bg-green-500">col-3</div>
         <div class="col-3 bg-green-400">col-3</div>
         <div class="col-3 bg-green-300">col-3</div>
         <div class="col-3 bg-green-200">col-3</div>
         <div class="col-12 bg-green-100">Footer</div>
      </div>
      
      "cols-*" not working without "row"
      <div class="cols-6 bg-gray-300">cols-6 alone (can check in DevTools)</div>
      
      "col-*" not working without "row"
      <div>
         <div class="col-12 bg-gray-300">col-12 alone (can check in DevTools)</div>
      </div>
    </div>

<!-- end snippet -->

The `@container` allows using container-specific variants such as `@md`, etc. But TailwindCSS's default breakpoints that consider the full viewport, like `sm`, `md`, etc., can also be used.

* [TailwindCSS v4 Playground](https://play.tailwindcss.com/CizPw9xqZF?size=250x560)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility row {
      --col-num: 12;
      display: flex;
      flex-wrap: wrap;
    }
    @utility cols-* {
      &.row {
        --col-num: --value(integer);
      }
    }
    @utility col-* {
      &:where(.row > *) {
        flex: 0 0 calc((100% / var(--col-num)) * --value(integer));
        max-width: calc((100% / var(--col-num)) * --value(integer));
        padding: 0 calc(var(--spacing) * 2);
      }
    }
    </style>

    <div class="@container space-y-4">
      Example with "row" where col-num will 12 by default
      <div class="row">
         <div class="col-12 bg-blue-600">Header</div>
         <div class="col-3 bg-blue-500">col-3</div>
         <div class="col-3 bg-blue-400">col-3</div>
         <div class="col-3 bg-blue-300">col-3</div>
         <div class="col-3 bg-blue-200">col-3</div>
         <div class="col-12 bg-blue-100">Footer</div>
      </div>
      
      Example with "row cols-1 md:cols-3 lg:cols-9"
      <div class="row cols-1 md:cols-3 lg:cols-9">
         <div class="col-12 bg-green-600">Header</div>
         <div class="col-1 lg:col-3 bg-green-500">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-400">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-300">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-200">col-1 lg:col-3</div>
         <div class="col-12 bg-green-100">Footer</div>
      </div>
    </div>

<!-- end snippet -->

### Alternative with `row-*` utility

We can eliminate the default 12-column value and the `cols-*` utility. Instead, with the `row-*` utility, we can always define the number of columns directly when declaring the row. This way, the number of columns becomes immediately clear even to external developers.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility row-* {
      --col-num: --value(integer);
      display: flex;
      flex-wrap: wrap;
    }
    @utility col-* {
      &:where([class^="row-"] > *) {
        flex: 0 0 calc((100% / var(--col-num)) * --value(integer));
        max-width: calc((100% / var(--col-num)) * --value(integer));
        padding: 0 calc(var(--spacing) * 2);
      }
    }
    </style>

    <div class="@container space-y-4">
      Example with "row" where col-num will 12 by default
      <div class="row-12">
         <div class="col-12 bg-blue-600">Header</div>
         <div class="col-3 bg-blue-500">col-3</div>
         <div class="col-3 bg-blue-400">col-3</div>
         <div class="col-3 bg-blue-300">col-3</div>
         <div class="col-3 bg-blue-200">col-3</div>
         <div class="col-12 bg-blue-100">Footer</div>
      </div>
      
      Example with "row-1 md:row-3 lg:row-9"
      <div class="row-1 md:row-3 lg:row-9">
         <div class="col-12 bg-green-600">Header</div>
         <div class="col-1 lg:col-3 bg-green-500">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-400">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-300">col-1 lg:col-3</div>
         <div class="col-1 lg:col-3 bg-green-200">col-1 lg:col-3</div>
         <div class="col-12 bg-green-100">Footer</div>
      </div>
    </div>

<!-- end snippet -->
