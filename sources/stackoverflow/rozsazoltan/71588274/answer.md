# Stack Overflow Question 71588274 — Answers

- Question ID: 71588274
- Question title: Trying to apply hover: to a Tailwind CSS custom-class I made, but it doesn't seems to work
- Question URL: https://stackoverflow.com/questions/71588274/trying-to-apply-hover-to-a-tailwind-css-custom-class-i-made-but-it-doesnt-see
- Question author: ASG4
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79545919
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71588274/trying-to-apply-hover-to-a-tailwind-css-custom-class-i-made-but-it-doesnt-see/79545919#79545919
- Question author: ASG4

### Answer Markdown

The previous answers suggested using `@layer utilities` for TailwindCSS v3.

### TailwindCSS v4 and new `@utility` CSS-first directive

However, starting from TailwindCSS v4, it is recommended to use `@utility` CSS-first directive instead of `@layer components` and `@layer utilities` to achieve the correct specificity.
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs
* [Adding custom utilities with `@utility`](https://tailwindcss.com/docs/upgrade-guide#adding-custom-utilities) - TailwindCSS v3 to v4 update guide

```css
@utility btn-primary {
  @apply bg-blue-500 text-2 text-orange-300;
}
@utility btn-secondary {
  @apply bg-orange-500 text-2 text-blue-300;
}
```

* [TailwindCSS v4 custom utilities was not successfully applied](https://stackoverflow.com/a/79535531/15167500) - StackOverflow

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* https://tailwindcss.com/docs/theme#theme-variable-namespaces */
    @theme {
      --text-2: 2rem; /* "text-2" is not default so I need to add it with new CSS-first configuration */
    }

    @utility btn-primary {
      @apply bg-blue-500 text-2 text-orange-300;
    }
    @utility btn-secondary {
      @apply bg-orange-500 text-2 text-blue-300;
    }
    </style>

    <div class="btn-primary hover:btn-secondary cursor-pointer">Button</div>

<!-- end snippet -->

Related:
* [`tailwindlabs/tailwindcss` issue #13342: `@apply` previous custom classes error](https://github.com/tailwindlabs/tailwindcss/issues/13342) - GitHub
* [`tailwindlabs/tailwindcss` issue #14143: Can't use `@apply` inside `@utility`](https://github.com/tailwindlabs/tailwindcss/issues/14143) - GitHub
* [`tailwindlabs/tailwindcss` PR #14144: Ensure `@apply` works inside `@utility`](https://github.com/tailwindlabs/tailwindcss/pull/14144) - GitHub

### Alternative solution for TailwindCSS v4 with `@variant` directive

It's not directly related to the question, but this solution might be more appealing to some than declaring two separate utilities.

In CSS, you can define a utility's default appearance and also specify its appearance for any variant, such as dark mode, hover, focus, or any other custom variant.

* [`@variant` directive](https://tailwindcss.com/docs/functions-and-directives#variant-directive) - TailwindCSS v4 Docs
* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* https://tailwindcss.com/docs/theme#theme-variable-namespaces */
    @theme {
      --text-2: 2rem; /* "text-2" is not default so I need to add it with new CSS-first configuration */
    }

    @utility btn-primary {
      @apply bg-blue-500 text-2 text-orange-300;
     
      @variant hover {
        @apply bg-orange-500 text-blue-300;
      }
    }
    </style>

    <div class="btn-primary cursor-pointer">Button</div>

<!-- end snippet -->

Related:
* [Can I apply multiple classes to children at once in TailwindCSS](https://stackoverflow.com/a/79426610/15167500) - StackOverflow
* [TailwindCSS @screen how to use](https://stackoverflow.com/a/79431283/15167500) - StackOverflow
* [From TailwindCSS v4: Declare Custom Variants](https://stackoverflow.com/a/79426418/15167500) - StackOverflow

### Extra example

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* https://tailwindcss.com/docs/theme#theme-variable-namespaces */
    @theme {
      --text-2: 2rem; /* "text-2" is not default so I need to add it with new CSS-first configuration */
    }

    @utility btn-primary {
      @apply bg-blue-500 text-2 text-orange-300;
      
      @variant hover {
        @apply btn-secondary;
      }
    }
    @utility btn-secondary {
      @apply bg-orange-500 text-2 text-blue-300;
    }
    </style>

    <div class="btn-primary cursor-pointer">Button</div>

<!-- end snippet -->

Or you can also use the `hover:classname` variant in `@apply`. However, the new `@variant` is just better because it allows you to declare even CSS settings for unqiue property.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /* https://tailwindcss.com/docs/theme#theme-variable-namespaces */
    @theme {
      --text-2: 2rem; /* "text-2" is not default so I need to add it with new CSS-first configuration */
    }

    @utility btn-primary {
      @apply bg-blue-500 text-2 text-orange-300 hover:btn-secondary;
    }
    @utility btn-secondary {
      @apply bg-orange-500 text-2 text-blue-300;
    }
    </style>

    <div class="btn-primary cursor-pointer">Button</div>

<!-- end snippet -->
