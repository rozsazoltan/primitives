# Stack Overflow Question 65946335 — Answers

- Question ID: 65946335
- Question title: How to make parent div activate styling of child div for hover and active
- Question URL: https://stackoverflow.com/questions/65946335/how-to-make-parent-div-activate-styling-of-child-div-for-hover-and-active
- Question author: Jakub
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79544828
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/65946335/how-to-make-parent-div-activate-styling-of-child-div-for-hover-and-active/79544828#79544828
- Question author: Jakub

### Answer Markdown

### `group` with `group-hover` (avaliable from TailwindCSS v2.0)

As the other answers show, one option is to use the `group` mechanism that has been built-in since v2.0.

**Note**: _The `group` and `group-hover` were introduced in v0, went through minor bug fixes and expansions in v1, became fully usable starting from v2, and have since continued to evolve and remain available._

* [Styling based on parent state - `group`, `group-*`](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state) - TailwindCSS v4 Docs
* [Differentiating nested groups](https://tailwindcss.com/docs/hover-focus-and-other-states#differentiating-nested-groups) - TailwindCSS v4 Docs
* [Complex selectors](https://tailwindcss.com/docs/styling-with-utility-classes#complex-selectors) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <a href="#" class="group block border-2 w-md">
      <div class="flex gap-4 items-center p-4 text-gray-500"> 
        <div class="h-8 w-1 group-hover:bg-green-300"></div>
        <h2 class="group-hover:text-green-300">Dashboard</h2>
        <p class="hidden group-hover:block">(group-hovered)</p>
      </div>
    </a>

<!-- end snippet -->

### `in-*` (avaliable from TailwindCSS v4.0)

The idea was raised in v3, but it became available in v4 to reference parent elements from child elements. The `in-*` variant serves this purpose, where, for example, with `in-[a:hover]:...`, the style added with the variant will be triggered when the parent `<a>` element's hover event occurs.

**Note**: _It is similar to the previous `group` solution, but here, there is no need to declare the group in the parent. Instead, it must be passed to the `in-*` variant to specify exactly which parent we are referring to._

* [Implicit groups](https://tailwindcss.com/docs/hover-focus-and-other-states#implicit-groups) - TailwindCSS v4 Docs
* [`tailwindlabs/tailwindcss` PR #15025: Add new `in-*` variant](https://github.com/tailwindlabs/tailwindcss/pull/15025) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <a href="#" class="block border-2 w-md">
      <div class="flex gap-4 items-center p-4 text-gray-500"> 
        <div class="h-8 w-1 in-[a:hover]:bg-green-300"></div>
        <h2 class="in-[a:hover]:text-green-300">Dashboard</h2>
        <p class="hidden in-[a:hover]:block">(in-hovered)</p>
      </div>
    </a>

<!-- end snippet -->

### `[&>div]` arbitrary variants (avaliable from TailwindCSS v3.1)

Similar to the `in-*` variant introduced in v4, but with the logic reversed, allowing you to reference the inner child from the outer parent.

* [Arbitrary variants](https://tailwindcss.com/docs/adding-custom-styles#arbitrary-variants) - TailwindCSS v4 Docs
* [How to access all the direct children of a div in TailwindCSS v4?](https://stackoverflow.com/a/79426418/15167500) - StackOverflow
* [`tailwindlabs/tailwindcss` PR #8299: Arbitrary variants](https://github.com/tailwindlabs/tailwindcss/pull/8299) - GitHub

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
        
    <a
      href="#"
      class="
        block border-2 w-md
        hover:[&_div.h-8]:bg-green-300
        hover:[&_h2]:text-green-300
        hover:[&_p.hidden]:block
      "
    >
      <div class="flex gap-4 items-center p-4 text-gray-500"> 
        <div class="h-8 w-1"></div>
        <h2>Dashboard</h2>
        <p class="hidden">(block by a:href:hover)</p>
      </div>
    </a>

<!-- end snippet -->
