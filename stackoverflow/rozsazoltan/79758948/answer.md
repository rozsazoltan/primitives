# Stack Overflow Question 79758948 — Answers

- Question ID: 79758948
- Question title: How to apply different nth-child styles in Tailwind CSS v4.1 at different breakpoints?
- Question URL: https://stackoverflow.com/questions/79758948/how-to-apply-different-nth-child-styles-in-tailwind-css-v4-1-at-different-breakp
- Question author: DevWebTk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79759038
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79758948/how-to-apply-different-nth-child-styles-in-tailwind-css-v4-1-at-different-breakp/79759038#79759038
- Question author: DevWebTk

### Answer Markdown

You can use the `odd` and `even` variants.

* [`:first`, `:last`, `:odd`, and `:even` selectors as variants](https://tailwindcss.com/docs/hover-focus-and-other-states#first-last-odd-and-even)

Use the max-breakpoint variants alongside the breakpoint variants, so you can revoke the odd-item styling above the XL breakpoint.

* [Targeting a breakpoint range](https://tailwindcss.com/docs/responsive-design#targeting-a-breakpoint-range)

And then you just need to chain the variants together. From left to right, in order of importance: first, declare the breakpoint, then use `*` to select the nested child elements, and finally, with `odd`/`even`, target the child elements and specify the styling for odd or even.

By default, up to the XL breakpoint, the odd children of the current element should have a blue background.
```none
max-xl:*:odd:bg-blue-500
```

From the XL breakpoint onward, the even children of the current element should have a blue background.
```none
xl:*:even:bg-blue-500
```

Example:
* [Tailwind Playground before `xl` breakpoint](https://play.tailwindcss.com/3pUm0ZotW2?size=580x720)
* [Tailwind Playground after `xl` breakpoint](https://play.tailwindcss.com/3pUm0ZotW2?size=1920x720)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>

    <div class="grid grid-cols-2 gap-10 text-white xl:grid-cols-4 max-xl:*:odd:bg-blue-500 xl:*:even:bg-blue-500">
      <div class="size-20 bg-gray-600">1</div>
      <div class="size-20 bg-gray-600">2</div>
      <div class="size-20 bg-gray-600">3</div>
      <div class="size-20 bg-gray-600">4</div>
      <div class="size-20 bg-gray-600">5</div>
      <div class="size-20 bg-gray-600">6</div>
      <div class="size-20 bg-gray-600">7</div>
      <div class="size-20 bg-gray-600">8</div>
      <div class="size-20 bg-gray-600">9</div>
      <div class="size-20 bg-gray-600">10</div>
    </div>

<!-- end snippet -->

Now that clarified this, you can replace `odd` and `even` with special arbitrary variants using the requested child selectors:

> Make every odd item (1, 3, 5, 7, 9) blue

```none
max-xl:*:odd:bg-blue-500
```

> Only make every 4th starting at 1 (1, 5, 9) blue

```none
xl:*:[:nth-child(4n+1)]:bg-blue-500
```

Example:
* [Tailwind Playground before `xl` breakpoint](https://play.tailwindcss.com/OCvCWT7pCA?size=580x720)
* [Tailwind Playground after `xl` breakpoint](https://play.tailwindcss.com/OCvCWT7pCA?size=1920x720)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser"></script>

    <div class="grid grid-cols-2 gap-10 text-white xl:grid-cols-4 max-xl:*:odd:bg-blue-500 xl:*:[:nth-child(4n+1)]:bg-blue-500">
      <div class="size-20 bg-gray-600">1</div>
      <div class="size-20 bg-gray-600">2</div>
      <div class="size-20 bg-gray-600">3</div>
      <div class="size-20 bg-gray-600">4</div>
      <div class="size-20 bg-gray-600">5</div>
      <div class="size-20 bg-gray-600">6</div>
      <div class="size-20 bg-gray-600">7</div>
      <div class="size-20 bg-gray-600">8</div>
      <div class="size-20 bg-gray-600">9</div>
      <div class="size-20 bg-gray-600">10</div>
    </div>

<!-- end snippet -->
