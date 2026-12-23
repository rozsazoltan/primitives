# Stack Overflow Question 79394071 — Answers

- Question ID: 79394071
- Question title: conditionally use utility class in tailwind css
- Question URL: https://stackoverflow.com/questions/79394071/conditionally-use-utility-class-in-tailwind-css
- Question author: qfwfq
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79394126
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79394071/conditionally-use-utility-class-in-tailwind-css/79394126#79394126
- Question author: qfwfq

### Answer Markdown

Instead of using the `.disabled` class, use the `disabled` attribute, which has built-in variants available by default.

### Use variants

> Style an input when it's disabled using the `disabled` variant:
> ```html
> <input class="disabled:opacity-75 ..." />
> ```

* [`disabled:` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#disabled)
* [`enabled:` variant](https://tailwindcss.com/docs/hover-focus-and-other-states#enabled)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <button class="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50" disabled>
      When Disabled
    </button>
    <button class="cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">
      When Enabled
    </button>

<!-- end snippet -->

If you want to assign these to the `.prev` and `.next` classes, you can do so in CSS using TailwindCSS `@apply` directive like this.

* [`@apply` directive](https://tailwindcss.com/docs/functions-and-directives#apply-directive)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    .custom {
      @apply cursor-pointer disabled:cursor-not-allowed disabled:opacity-50;
    }
    </style>

    <button class="custom" disabled>
      When Disabled
    </button>
    <button class="custom">
      When Enabled
    </button>

<!-- end snippet -->

Or you can try assigning it with `@variant`, formatting the disabled variant as `@variant disabled { ... }`.

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    .custom {
      @apply cursor-pointer;
      
      @variant disabled {
        @apply cursor-not-allowed opacity-50;
      }
    }
    </style>

    <button class="custom" disabled>
      When Disabled
    </button>
    <button class="custom">
      When Enabled
    </button>

<!-- end snippet -->

Personally, I love using `@variant`. It reduces the need to repeatedly type out the variant name and makes the code more organized.

### Use `.disabled` class (not recommended)

If you still want to use the `.disabled` class—for whatever reason—you can achieve the desired result using CSS syntax.

* [Target an element if it has more than one class applied](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Basic_selectors#target_an_element_if_it_has_more_than_one_class_applied) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <style type="text/tailwindcss">
    .custom {
      @apply cursor-pointer;
    }

    .custom.disabled {
      @apply cursor-not-allowed opacity-50;
    }
    </style>

    <button class="custom disabled">
      When Disabled
    </button>
    <button class="custom">
      When Enabled
    </button>

<!-- end snippet -->
