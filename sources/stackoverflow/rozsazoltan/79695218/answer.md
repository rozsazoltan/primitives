# Stack Overflow Question 79695218 — Answers

- Question ID: 79695218
- Question title: Custom colors are not working as expected, despite the CSS-first declaration
- Question URL: https://stackoverflow.com/questions/79695218/custom-colors-are-not-working-as-expected-despite-the-css-first-declaration
- Question author: Lulceltech
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79695235
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79695218/custom-colors-are-not-working-as-expected-despite-the-css-first-declaration/79695235#79695235
- Question author: Lulceltech

### Answer Markdown

**Draft**: _I'm sharing the answer, but it's not comprehensive - it only relates to the code of question!_

Since January 2025, TailwindCSS v4 has been released, and the JS-based legacy configuration has become deprecated. It's now replaced by the new CSS-first configuration. Because of this, your `tailwind.config.js` file can even be removed entirely.

* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

The `content` property, which is marked as very important in your file, has become irrelevant starting from v4. TailwindCSS v4 introduced automatic source detection, meaning it can automatically locate your files without needing manual configuration.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

When using the Vite plugin, it's important to ensure that a `.gitignore` file is present in the root folder, and that there are no other `.gitignore` files above the root directory. You can ensure this by running the `git init` command in the root folder. Although in this case, formatting would typically not 'work at all' by default, as it would take too long to load in the background. See more:

* [Is "git init" required when using the TailwindCSS v4 Vite plugin?](https://stackoverflow.com/q/79694693/15167500) - StackOverflow

### Define custom colors

The colors you listed in the file have been nicely translated into the CSS-first approach.

* [`@theme` directive](https://tailwindcss.com/docs/functions-and-directives#theme-directive) - TailwindCSS v4 Docs
* [Where are theme variables?](https://tailwindcss.com/docs/theme#what-are-theme-variables) - TailwindCSS v4 Docs
* [Generating all CSS variables](https://tailwindcss.com/docs/theme#generating-all-css-variables) - TailwindCSS v4 Docs

### What's difference between `@theme {...}` and `@theme static {...}`?

The `@theme` only adds the declared values to `:root` as CSS variables if they are used at least once.

In contrast, values declared in `@theme static` are always emitted regardless of usage, making them available later as `var(--color-primary)` even if you haven't used classes like `bg-primary`, `text-primary`, `border-primary`, etc. in your code.

|`@theme`|`@theme static`|
|---|---|
|I declared two colors, but only used one - `primary`. As you can see, only the variable for `primary` was added.|In the second case, I again declared two colors and only used `primary`, yet variables for both colors were generated.|
|[![@theme example generated css][1]][1]|[![@theme static example generated css][2]][2]|


  [1]: https://i.sstatic.net/TXe5LWJj.png
  [2]: https://i.sstatic.net/1YjhMI3L.png
