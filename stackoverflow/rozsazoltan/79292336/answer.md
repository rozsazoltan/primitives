# Stack Overflow Question 79292336 — Answers

- Question ID: 79292336
- Question title: How to declare your own classes similar to `bg-colorname` as a `custom-*` utility, which can accept nested colors from the Tailwind color palette
- Question URL: https://stackoverflow.com/questions/79292336/how-to-declare-your-own-classes-similar-to-bg-colorname-as-a-custom-utilit
- Question author: AnJ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79771971
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79292336/how-to-declare-your-own-classes-similar-to-bg-colorname-as-a-custom-utilit/79771971#79771971
- Question author: AnJ

### Answer Markdown

Although the question is old and related to v3, it provides an excellent summary of what you want to achieve, so I will leave a TailwindCSS v4-specific answer here as well.

## TailwindCSS v4

The use of tailwind.config.js has been discontinued, and a new CSS-first configuration has been introduced. A new `@utility` directive is now used to create such new classes, i.e., "utilities". Its syntax allows you to declare two variables: value and modifier.

* [New configuration option in v4](https://stackoverflow.com/a/79383770/15167500)
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)

### Use namespaces with functional utilities

Let's first look at how to use a color with only value, as you requested:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-clifford: #da373d;
    }

    @utility custom-* {
      /* can access all colors */
      color: --value(--color-*);
    }
    </style>

    <div class="text-3xl custom-sky-500">Hello World!</div>
    <div class="text-3xl custom-clifford">Hello Clifford!</div>

<!-- end snippet -->

### Use _nested_ namespaces with functional utilities

In case of _nested_ namespaces/colors, however, the static part of the namespace (emerald) does not need to be repeated in the name, since only the part marked with `*` is passed to replace the `*`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility custom-* {
      /* only accepts emerald-* colors */
      color: --value(--color-emerald-*);
    }
    </style>

    <div class="text-3xl custom-sky-500">Hello World!</div>
    <div class="text-3xl custom-500">Hello Custom!</div>

<!-- end snippet -->

Multiple different color palettes:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --mycustom-emerald-200: var(--color-emerald-200);
      --mycustom-emerald-400: var(--color-emerald-400);
      --mycustom-amber-200: var(--color-amber-200);
      --mycustom-amber-400: var(--color-amber-400);
    }

    @utility custom-* {
      /* only accepts --mycustom-* namespace colors */
      color: --value(--mycustom-*);
    }
    </style>

    <div class="text-3xl custom-sky-500">Hello World!</div>
    <div class="text-3xl custom-emerald-200">Hello Custom!</div>
    <div class="text-3xl custom-amber-400">Hello Custom!</div>


<!-- end snippet -->

In this case, unfortunately, the functionality for duplicating different namespaces is still missing in v4.1. Otherwise, I recommend using `--color-*` to access all colors.

* [`tailwindlabs/tailwindcss` discussion #18702 - Reuse theme properties](https://github.com/tailwindlabs/tailwindcss/discussions/18702)

### What are modifiers in functional utilities?

Now let's see what modifier is for and how you might implement it.

For example, in the `bg-red/50` case you mentioned, `red` is the value, `50` is the modifier, and according to the configuration, 50 is applied to control opacity. You can apply the same logic to your `custom-*` utility as well.

Providing a modifier is not mandatory, so there is no need to extend the `custom-*` either. In this example, I optionally allow an additional color code for the background color:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-clifford: #da373d;
    }

    @utility custom-* {
      color: --value(--color-*);
      background-color: --modifier(--color-*);
    }
    </style>

    <div class="text-3xl custom-sky-500">Hello World!</div>
    <div class="text-3xl custom-sky-500/emerald-950">Hello World!</div>
    <div class="text-3xl custom-clifford">Hello Clifford!</div>
    <div class="text-3xl custom-clifford/red-950">Hello Clifford!</div>

<!-- end snippet -->

Or, similar to `bg-red/50`, I can also use it for opacity:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-clifford: #da373d;
    }

    @utility custom-* {
      /* apply this if modifier doesn't exists */
      color: --value(--color-*);
      
      /* apply this if modifier exists */
      color: color-mix(in srgb, --value(--color-*) calc(--modifier(integer) * 1%), transparent);
      @supports (color: color-mix(in lab, red, red)) {
        color: color-mix(in oklab, --value(--color-*) calc(--modifier(integer) * 1%), transparent);
      }
    }
    </style>

    <div class="text-3xl custom-sky-500">Hello World!</div>
    <div class="text-3xl custom-sky-500/50">Hello World!</div>
    <div class="text-3xl custom-clifford">Hello Clifford!</div>
    <div class="text-3xl custom-clifford/40">Hello Clifford!</div>

<!-- end snippet -->

Some related question for `@utility`:
* [Tailwind functional utilities](https://stackoverflow.com/a/79760469/15167500)
* [Combining multiple utilities to avoid code duplication; attaching a prefix to --value due to utility name shortening](https://stackoverflow.com/a/79656982/15167500)

### CSS nesting with TailwindCSS v4

Within the given utility, you can also use CSS nesting, since TailwindCSS v4 targets the 2023 baseline. Therefore, it is expected that the browser in use supports CSS nesting.

* [CSS nesting with TailwindCSS (the last paragraph at the bottom of the answer)](https://stackoverflow.com/a/79754176/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --color-clifford: #da373d;
    }

    @utility custom-* {
      position: relative;
      color: --value(--color-*);
      
      &:before, &:after {
        content: '';
        position: absolute;
        height: --spacing(2);
        width: --spacing(2);

        background-color: color-mix(in srgb, --value(--color-*) 30%, transparent);
        @supports (color: color-mix(in lab, red, red)) {
          background-color: color-mix(in oklab, --value(--color-*) 30%, transparent);
        }
      }
      
      &:before {
        top: calc(var(--spacing) * -2);
        left: calc(var(--spacing) * -2);
      }
      
      &:after {
        bottom: calc(var(--spacing) * -2);
        right: calc(var(--spacing) * -2);
      }
    }
    </style>

    <div class="m-4 text-3xl custom-sky-500 max-w-max before:rounded-full">Hello World!</div>
    <div class="m-4 text-3xl custom-clifford max-w-max after:rounded-full">Hello Clifford!</div>

<!-- end snippet -->
