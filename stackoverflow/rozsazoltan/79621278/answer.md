# Stack Overflow Question 79621278 — Answers

- Question ID: 79621278
- Question title: Next.js + Tailwind CSS: Conflict between breakpoints and custom CSS classes
- Question URL: https://stackoverflow.com/questions/79621278/next-js-tailwind-css-conflict-between-breakpoints-and-custom-css-classes
- Question author: SKY
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79621312
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79621278/next-js-tailwind-css-conflict-between-breakpoints-and-custom-css-classes/79621312#79621312
- Question author: SKY

### Answer Markdown

**TLDR**: _To prevent TailwindCSS from being overridden, you need to use layers. In order for certain classes, like `text-400-24` and `text-700-28`, to properly override each other, you need to declare utilities; see the perfect solution in the last example._

`@layer` plays an important role in CSS. The issue you discovered stems from the fact that you declared your custom CSS classes as unlayered. However, in CSS, unlayered classes have higher specificity than any class defined within a `@layer`.

* [CSS: `@layer` at-rule](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) - MDN Docs
* [`@layer` priority](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer#description) - MDN Docs

The solution is to place all your custom classes within the appropriate layer - for example, `@layer base`.

* [From v4 the reset style cannot be overridden by TailwindCSS classes](https://stackoverflow.com/a/79441699/15167500) - StackOverflow
* [Adding base styles](https://tailwindcss.com/docs/adding-custom-styles#adding-base-styles) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --breakpoint-sm: 375px;
      --breakpoint-md: 744px;
      --breakpoint-lg: 1200px;
    }

    @layer base {
      .text-700-28 {
        font: 700 1.75rem "noto", serif;
      }

      .text-700-24 {
        font: 700 1.5rem "noto", serif;
      }

      .text-400-24 {
        font: 400 1.5rem "noto", serif;
      }
    }
    </style>

    <div class="p-2 flex flex-col gap-2 text-400-24 md:text-700-28">
      <div>Low to High Price</div>
      <div>High to Low Price</div>
      <div>CreatedAt</div>
    </div>

    Click on Full Page to view the md version.

<!-- end snippet -->

**Note**: _I modified the classes, as the ones in the example HTML were not mentioned in the question. I replaced them with the classes from the question: `400-24` and `700-28`._

**Note**: _The reason why the md isn't working is that `.text-700-28` is being overridden by the later declared `.text-400-24`._

In this case, the order of class declarations also matters; so I'd also consider using a utility declaration. You could do it like this:

* [Adding custom styles: Simple utilities](https://tailwindcss.com/docs/adding-custom-styles#simple-utilities) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme inline {
      --breakpoint-sm: 375px;
      --breakpoint-md: 744px;
      --breakpoint-lg: 1200px;
    }

    @utility text-700-28 {
      font: 700 1.75rem "noto", serif;
    }

    @utility text-700-24 {
      font: 700 1.5rem "noto", serif;
    }

    @utility text-400-24 {
      font: 400 1.5rem "noto", serif;
    }
    </style>

    <div class="p-2 flex flex-col gap-2 text-400-24 md:text-700-28">
      <div>Low to High Price</div>
      <div>High to Low Price</div>
      <div>CreatedAt</div>
    </div>

<!-- end snippet -->
