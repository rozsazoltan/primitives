# Stack Overflow Question 79599447 — Answers

- Question ID: 79599447
- Question title: How to add and use custom breakpoint TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79599447/how-to-add-and-use-custom-breakpoint-tailwindcss-v4
- Question author: Jeene Simon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79605889
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79599447/how-to-add-and-use-custom-breakpoint-tailwindcss-v4/79605889#79605889
- Question author: Jeene Simon

### Answer Markdown

> Note that **it's important to always use the same unit for defining your breakpoints** or the generated utilities may be sorted in an unexpected order, causing breakpoint classes to override each other in unexpected ways.
> 
> **Tailwind uses rem for the default breakpoints**, so if you are adding additional breakpoints to the defaults, make sure you use rem as well.
> <hr>
>
> Source: [Customizing your theme](https://tailwindcss.com/docs/responsive-design#customizing-your-theme) - TailwindCSS v4 Docs

By default, dynamic `rem` units are used for defining all breakpoints. The advantage of `rem` is that it ensures consistent scaling between breakpoints. Fixed `px` breakpoints - like the one you're using - are not ideal because they are static. For example, `64rem` can actually be larger or smaller depending on the root font size of the page.

The recommendation is to define all breakpoints using `rem` units. That way, `xxl` will always come after `xl` as expected.

In terms of order, Tailwind CSS treats breakpoints defined in `px` as weaker and places them before those defined in `rem`.

Which one is larger - `1380px` or `64rem`? There's no fixed answer to this question at build time, because `rem` can vary depending on the base font size. You might say that you're not going to change it, but any external influence - such as user settings or styles - could alter the base font size. As a result, `1380px` could end up being larger than `64rem`, or smaller.

### Solution #1

Instead, calculate the ideal `xxl` size for your use case in `rem`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* 86.25rem is definitely larger than 64rem, so it will be placed in the correct order in the compiled CSS */
      --breakpoint-xxl: 86.25rem; /* 64rem = 1024xp --> 1380px = 86.25rem */
    }
    </style>

    <div class="flex lg:flex-col lg:bg-red-500 xxl:flex-row xxl:bg-green-500">
      <p>Hello</p>
      <p>World</p>
    </div>

<!-- end snippet -->


* [TailwindCSS v4 Playground with `--breakpoint-xxl: 1380px;` - Not working expected](https://play.tailwindcss.com/py23VIOLwl?file=css)
* [TailwindCSS v4 Playground with **`--breakpoint-xxl: 86.25rem;`** - **Expected result**](https://play.tailwindcss.com/5E6j18pFqg?file=css)

In this case, if you define a value greater than lg's `64rem`, the `xxl:` breakpoint will automatically become stronger than the `lg:` breakpoint.

### Solution #2

Or if you absolutely want to stick with `px`, then redefine all the default breakpoints as well using the table below:

* [Removing default breakpoints](https://tailwindcss.com/docs/responsive-design#removing-default-breakpoints) - TailwindCSS v4 Docs
* [Responsive design](https://tailwindcss.com/docs/responsive-design) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      /* cleared everything with the initial value, but I manually entered everything from the documentation table */
      --breakpoint-*: initial;
      /* can set the breakpoints you want to keep */
      --breakpoint-sm: 640px;
      --breakpoint-md: 768px;
      --breakpoint-lg: 1024px;
      --breakpoint-xl: 1280px;
      --breakpoint-xxl: 1380px; /* added your custom breakpoint here */
      --breakpoint-2xl: 1536px;
    }
    </style>

    <div class="flex lg:flex-col lg:bg-red-500 xxl:flex-row xxl:bg-green-500">
      <p>Hello</p>
      <p>World</p>
    </div>

<!-- end snippet -->

* [TailwindCSS v4 Playground with only `px` breakpoints - **Expected result**](https://play.tailwindcss.com/Vo86NgoP1A?file=css)

This will ensure the order is correct again, as `1380px` will always be larger than `1024px`, so it will be in the proper order in the compiled CSS.
