# Stack Overflow Question 79621465 — Answers

- Question ID: 79621465
- Question title: How to use new `@container` in TailwindCSS v4 instead of `theme.container` JS-based property?
- Question URL: https://stackoverflow.com/questions/79621465/how-to-use-new-container-in-tailwindcss-v4-instead-of-theme-container-js-ba
- Question author: Бекжан Рыспеков
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79621493
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79621465/how-to-use-new-container-in-tailwindcss-v4-instead-of-theme-container-js-ba/79621493#79621493
- Question author: Бекжан Рыспеков

### Answer Markdown

### New CSS-first configuration instead of `tailwind.config.js`

In TailwindCSS v4, the JavaScript-based configuration in `tailwind.config.js` has been deprecated by default in favor of a CSS-first approach using directives. To customize the TailwindCSS theme, the `@theme` directive is used, allowing you to define your own configuration through predefined namespaces.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Theme variables](https://tailwindcss.com/docs/theme) - TailwindCSS v4 Docs
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

The v3 configuration you provided has been removed.

```js
// TailwindCSS v3 JavaScript-based configuration
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '2rem',
      },
      screens: {
        '2xl': '1400px',
      },
    },
  },
}
```

It can be reintroduced afterward with `@utility` (see [upgrade guide](https://tailwindcss.com/docs/upgrade-guide#container-configuration)):
* [How to restore responsive **container** (without `@`) in TailwindCSS v4](https://stackoverflow.com/a/79650025/15167500) - StackOverflow

In your case:

<!-- begin snippet: js hide: true console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @utility container {
      width: 100%;
      margin-inline: auto;
      padding: --spacing(4);
      
      @variant sm {
        padding: --spacing(8);
      }

      @variant 2xl {
        width: var(--breakpoint-2xl);
      }
    }
    </style>

    <div class="container bg-red-100">
      <div class="
        flex w-full justify-between items-center bg-red-400
      ">
        <div class="title font-bold">Sensei</div>
        <div class="etc">
          <button class="rounded-full">Contact</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

### New `@container` breakpoint system

However instead a new `@container` was introduced - which is what the question is actually asking about, though it somewhat mixed up the old `theme.container` and new concepts `@container` with `@breakpoint`.

#### To transition from the old `theme.container`, you need utilities

These cannot be centrally tied to `@container`, because `@container` is more global - it can be applied not just to containers, but to any element where you want to control utilities relative to the parent element's width. So wherever you previously used `container` but now want to use only `@container`, feel free to use utilities to customize that container.

|Old `theme.container` property|Utility you might need alongside `@container`|
|---|---|
|`theme.container.center`|`mx-auto`|
|`theme.container.padding.DEFAULT`|`p-4` (if `--spacing` will be `0.25rem` default value)|
|`theme.container.padding.sm`|`sm:p-8` (if `--spacing` will be `0.25rem` default value)|
|`theme.container.screens.2xl`|`2xl:w-[1400px]`|

**Note**: _Starting from TailwindCSS v4, padding is linked to a global spacing variable, allowing you to customize the unit scale between different padding values by adjusting the spacing configuration. See more: [Padding: Customizing your theme](https://tailwindcss.com/docs/padding#customizing-your-theme)_

**Note**: _To center an element horizontally, use the `mx-auto` class._

#### `@container`'s custom breakpoints always start with the `@` symbol

`@container` is similar to the earlier breakpoints, but it can be used specifically within a parent element, and the parent's width can be used to configure its content. More details here:
* [Tailwind **`@container`** query behavior](https://stackoverflow.com/a/79763587/15167500) - StackOverflow
* [Use the **`@container`** class to mark an element as a container](https://tailwindcss.com/docs/responsive-design#basic-example) - TailwindCSS v4 Docs

For `@container`, you can customize the sizes of its breakpoints using the `--container-*` namespace.

* [Container size reference: `@sm`, `@md`, ...](https://tailwindcss.com/docs/responsive-design#container-size-reference) - TailwindCSS v4 Docs
* [Container query ranges: `@max-sm`, `@max-md`, ...](https://tailwindcss.com/docs/responsive-design#container-query-ranges) - TailwindCSS v4 Docs
  * from 16rem (256px) to 80rem (1280px)
  * so container breakpoints starts with `@3xs` and ends with `@7xl`
* [Using custom container sizes](https://tailwindcss.com/docs/responsive-design#using-custom-container-sizes) - TailwindCSS v4 Docs
  * see more here: [`@breakpoint` (for container)](https://stackoverflow.com/a/79763587/15167500)

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="@container mx-auto 2xl:w-[1400px] p-4 sm:p-8 bg-red-100">
      <div class="
        flex w-full justify-between items-center bg-red-400
        px-4 
        @sm:px-6 
        @lg:px-8
      ">
        <div class="title font-bold">Sensei</div>
        <div class="etc">
          <button class="rounded-full">Contact</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

Named containers with example `header` name:

* [Responsive design: Named containers](https://tailwindcss.com/docs/responsive-design#container-queries) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="@container/header mx-auto 2xl:w-[1400px] p-4 sm:p-8 bg-red-100">
      <div class="
        flex w-full justify-between items-center bg-red-400
        px-4 
        @sm/header:px-6 
        @lg/header:px-8
      ">
        <div class="title font-bold">Sensei</div>
        <div class="etc">
          <button class="rounded-full">Contact</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

**Note**: _Mentioning the differences: You no longer need to repeat the word `container`. The `@` symbol before a variant indicates that you want to target a container-specific breakpoint. From now on, only the breakpoint declaration is associated with the container. Everything else is shared globally across the project. In the case of a named container, the name must be specified at the breakpoint, as shown in the second example._

In your case:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      /* Remove default breakpoints for media query - sm:, md:, lg:, ... */
      --breakpoint-*: initial; /* instead of --breakpoint-default */
      /* New breakpoints for media query - tablet:, laptop:, desktop: */
      --breakpoint-tablet: 40rem;
      --breakpoint-laptop: 64rem;
      --breakpoint-desktop: 80rem;
      
      /* Remove default breakpoints for @container - @sm:, @md:, @lg:, ... */
      --container-*: initial;
      /* New breakpoints for @container - @tablet:, @laptop:, @desktop: */
      --breakpoint-tablet: 20rem;
      --breakpoint-laptop: 32rem;
      --breakpoint-desktop: 40rem;
    }
    </style>

    <div class="@container/header mx-auto desktop:w-[1400px] p-4 sm:p-8 bg-red-100">
      <div class="
        flex w-full justify-between items-center bg-red-400
        px-4 
        @tablet/header:px-6 
        @desktop/header:px-8
      ">
        <div class="title font-bold">Sensei</div>
        <div class="etc">
          <button class="rounded-full">Contact</button>
        </div>
      </div>
    </div>

<!-- end snippet -->

### New `@container-size` utility from TailwindCSS v4.1.14

* [`tailwindlabs/tailwindcss` PR #18901: Add `@container-size` utility](https://github.com/tailwindlabs/tailwindcss/pull/18901)
