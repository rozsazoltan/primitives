# Stack Overflow Question 79502764 — Answers

- Question ID: 79502764
- Question title: TailwindCSS v4 hover cannot be applied to child elements
- Question URL: https://stackoverflow.com/questions/79502764/tailwindcss-v4-hover-cannot-be-applied-to-child-elements
- Question author: 卢佳楠
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79507199
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79502764/tailwindcss-v4-hover-cannot-be-applied-to-child-elements/79507199#79507199
- Question author: 卢佳楠

### Answer Markdown

In the code you wrote, the hover event applies to the `ul` element, not to its first and second children, see here:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <ul class='w-60 h-80 bg-green-50 hover:nth-1:bg-black hover:nth-2:bg-blue-800'>
      <li class='bg-green-500/30 w-20 h-20'>aaaaaa</li>
      <li class='bg-green-500/50 w-20 h-20'>bbbbbb</li>
      <li class='bg-green-500/70 w-20 h-20'>ccccc</li>
    </ul>

<!-- end snippet -->

### Solution #1

TL;DR: _On parent hover, the hover styles of the child elements should be immediately activated._

If the desired result is for the first and second children to change background color on hover when the `ul` is hovered, you need to use the `group` variant. In this case, the `ul` becomes a `group`, and then the children can be customized using the `group-hover:` variant to style them on the `ul:hover` event:

* [Complex selectors such as `group-*`, `group-focus`, `group-active` and many more](https://tailwindcss.com/docs/styling-with-utility-classes#complex-selectors) - TailwindCSS v4 Docs
* [Styling based on parent state by `group-*`, `group-hover`, ...](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-based-on-parent-state) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <ul class='w-60 h-80 bg-green-50 group'>
      <li class='bg-green-500/30 w-20 h-20 group-hover:bg-black'>aaaaaa</li>
      <li class='bg-green-500/50 w-20 h-20 group-hover:bg-blue-800'>bbbbbb</li>
      <li class='bg-green-500/70 w-20 h-20'>ccccc</li>
    </ul>

<!-- end snippet -->

### Solution #2

TL;DR: _Declare the hover styles of the child elements in the parent element._

If the goal is to define the hover state for the first and second children within the `ul` instead of defining them directly on the elements, you can create custom variants:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [How to access all the direct children of a div in TailwindCSS v4?](https://stackoverflow.com/a/79426418/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* Source: https://stackoverflow.com/a/79426418/15167500 */
    @custom-variant child (& > *);
    </style>

    <ul class='w-60 h-80 bg-green-50 child:first:hover:bg-black child:nth-2:hover:bg-blue-800'>
      <li class='bg-green-500/30 w-20 h-20'>aaaaaa</li>
      <li class='bg-green-500/50 w-20 h-20'>bbbbbb</li>
      <li class='bg-green-500/70 w-20 h-20'>ccccc</li>
    </ul>

<!-- end snippet -->

So you can declare `nth-1`, `nth-2`, or `nth-[n]` and anything else, and it will be equivalent to `:nth-child(n)`. To select the first child, there is also the `first` variant, which is more readable.

* [`nth-[n]` variant for `:nth-child()`](https://tailwindcss.com/docs/hover-focus-and-other-states#nth-child) - TailwindCSS v4 Docs

However, if you apply these to the `ul`, it means that the _1st `ul`_ should be like this, and the _2nd `ul`_ should be like that, not that the _1st child of the `ul`_ should be like this and the _2nd child_ should be like that. To target the children within the `ul`, I create our custom variant called `child`, which tells us to select all children of the current element.

Then, I specify that we should only select the first (`child:first:`) or the second (`child:nth-2:`) child among them. After that, I state that the formatting should only apply on hover (`child:first:hover:` and `child:nth-2:hover:`).

### Solution #3

Or simply apply the `nth-[n]` variant to the `li`.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <ul class='w-60 h-80 bg-green-50'>
      <li class='bg-green-500/30 w-20 h-20 first:hover:bg-black nth-2:hover:bg-blue-800'>aaaaaa</li>
      <li class='bg-green-500/50 w-20 h-20 first:hover:bg-black nth-2:hover:bg-blue-800'>bbbbbb</li>
      <li class='bg-green-500/70 w-20 h-20 first:hover:bg-black nth-2:hover:bg-blue-800'>ccccc</li>
    </ul>

<!-- end snippet -->

### Conclusion

I wrote _Solution #1_ because it wasn't clear whether you wanted to react to the `ul:hover` event or simply declare different hover colors for the child elements within the `ul`. So, I recommend _Solution #1_ if you want the `li` elements' hover styles to activate when `ul:hover` is triggered.

_Solution #2_ is an example of how you can declare `li`-specific classes inside the `ul` if that's your main goal. With _Solution #2_, you can define all `li`-related styles directly within `ul`. Whether this is the better approach depends on the use case. Sometimes, this method is more convenient, while in other cases, _Solution #3_ is the simpler choice.

I included _Solution #3_ in case the usage of the `nth-[n]` variant wasn't entirely clear. This variant determines the styling of an element based on its position within its parent (e.g., how it should appear when it is the 1st, 2nd, or nth child).
