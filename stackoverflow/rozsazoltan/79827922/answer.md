# Stack Overflow Question 79827922 — Answers

- Question ID: 79827922
- Question title: DaisyUI Navbar is generating scrollbar on fullpage site
- Question URL: https://stackoverflow.com/questions/79827922/daisyui-navbar-is-generating-scrollbar-on-fullpage-site
- Question author: Alan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79827937
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79827922/daisyui-navbar-is-generating-scrollbar-on-fullpage-site/79827937#79827937
- Question author: Alan

### Answer Markdown

The shared `Navbar` component does not have a fixed height set, but it still has a height, which is determined dynamically by its content - for example, `100px`.

Your content `<div>` also has a height, which you set to `h-screen`, meaning `100vh`. But the entire screen height is `100vh`.

What you're seeing is the `body` element's own scrollbar, which is why you couldn't disable it from different parts of the code. The `body` is overflowing by the height of the `navbar plus 100vh`.

So `100vh + 100px` results in overflow. You need to reduce the height of your main `<div>` by the height of the `Navbar`. The same applies to the child elements as well.

Example: `h-[100vh-100px]`

If I assume that the `Navbar`'s height was defined using an `h-*` utility, you can introduce a new utility in v4 that subtracts the appropriate height from h-screen, like this:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility h-screen-minus-* {
      height: calc(100vh - var(--spacing) * --value(integer)); /* handle numbers e.g. h-screen-minus-12 */
      height: calc(100vh - --value([length])); /* handle arbitrary values e.g. h-screen-minus-[20px] */
    }
    </style>

    <div class="flex">
      <!-- Wrong example -->
      <div class="w-1/2">
        <div class="h-12 w-full bg-amber-300">
          Navbar
        </div>
        <div class="h-screen w-full bg-emerald-300">
          Content with h-screen
        </div>
      </div>
      
      <!-- Good example with arbitrary h-* utility -->
      <div class="w-1/2">
        <div class="h-12 w-full bg-amber-300">
          Navbar
        </div>
        <div class="h-[calc(100vh-(var(--spacing)*12))] w-full bg-emerald-300">
          Content with h-[calc(100vh-(var(--spacing)*12))]
        </div>
      </div>
      
      <!-- Good example with new h-screen-minus-* utility -->
      <div class="w-1/2">
        <div class="h-12 w-full bg-amber-300">
          Navbar
        </div>
        <div class="h-screen-minus-12 w-full bg-emerald-300">
          Content with h-screen-minus-12
        </div>
      </div>
    </div>

<!-- end snippet -->

With your code:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @utility h-screen-minus-* {
      height: calc(100vh - var(--spacing) * --value(integer)); /* handle numbers e.g. h-screen-minus-12 */
      height: calc(100vh - --value([length])); /* handle arbitrary values e.g. h-screen-minus-[20px] */
    }
    </style>

    <div class="h-12 w-full flex items-center justify-center bg-stone-300">
      Navbar
    </div>
    <div class="snap-y snap-mandatory h-screen-minus-12 overflow-y-scroll scroll-smooth">
      <section class="snap-start h-screen-minus-12 flex items-center justify-center bg-gray-100">
        <h1 class="text-4xl">Home Section</h1>
      </section>

      <section class="snap-start h-screen-minus-12 flex items-center justify-center bg-gray-200">
        <h1 class="text-4xl">About Section</h1>
      </section>

      <section class="snap-start h-screen-minus-12 flex items-center justify-center bg-gray-300">
        <h1 class="text-4xl">Contact Section</h1>
      </section>
    </div>

<!-- end snippet -->

Related:
* [New utilities `h-screen-minus-{integer}`](https://stackoverflow.com/a/79546693/15167500)

So you will need a fixed `Navbar` height (e.g. `h-12`) in order to reliably calculate the height of the content relative to it (e.g. with new utility: `h-screen-minus-12` or natively: `h-[calc(100vh-(var(--spacing)*12))]`).
