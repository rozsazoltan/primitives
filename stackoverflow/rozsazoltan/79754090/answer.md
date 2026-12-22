# Stack Overflow Question 79754090 — Answers

- Question ID: 79754090
- Question title: How to use nested CSS classes in Tailwind CSS v4.1 with CLI compiler (no tailwind.config.js support)
- Question URL: https://stackoverflow.com/questions/79754090/how-to-use-nested-css-classes-in-tailwind-css-v4-1-with-cli-compiler-no-tailwin
- Question author: DevWebTk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79754176
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79754090/how-to-use-nested-css-classes-in-tailwind-css-v4-1-with-cli-compiler-no-tailwin/79754176#79754176
- Question author: DevWebTk

### Answer Markdown

### Unknown at rule

You don't mention where you're seeing this error message. It's important to note that there are significant differences between an error and a warning.

> [WARNING] Unknown at rule @apply

This message is coming from VSCode or another IDE, since it doesn't recognize TailwindCSS's custom syntax. To fix this in VSCode, you need to use the official TailwindCSS IntelliSense extension:
* [**Tailwind CSS v4 - Unknown at rule `@plugin`, `@custom-variant`, `@theme`, `@utility`, `@variant`, `@apply`, `@source`, `@reference` in global.css**](https://stackoverflow.com/a/79513027/15167500)
* [Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes](https://stackoverflow.com/a/79561483/15167500)


Other related:
* [JetBrains: IntelliJ IDEA with TailwindCSS](https://www.jetbrains.com/help/idea/tailwind-css.html)

### Tailwind CLI not working

You said you installed the TailwindCSS v4 CLI, but the command you're using looks like it's for v3. Starting with v4, it should look like this:
* [Problem installing TailwindCSS after `npx tailwindcss init` command - tailwindcss not recognized - NPM error could not determine executable to run](https://stackoverflow.com/a/79380522/15167500)

```none
npx @tailwindcss/cli -i ./src/input.css -o ./dist/output.css --watch
```

### Sass is not supported

I see you tagged your question with Sass. TailwindCSS v4 officially does not support Sass or other preprocessors. See more here:
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

### Oh no, what will I do without `tailwind.config.js`

Also, v4 doesn't require a `tailwind.config.js`, so I can't really interpret the first part of your question. Use CSS-first configuration:
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide)
* [Theme variables (configuration)](https://tailwindcss.com/docs/theme)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500)
* [How to override theme variables in TailwindCSS v4 - `@theme` vs `@layer theme` vs `:root`](https://stackoverflow.com/a/79691838/15167500)
* [Should I use `@theme` or `@theme inline`?](https://stackoverflow.com/a/79705934/15167500)
* [When should I use `*` and when should I use `:root, :host` as the parent selector?](https://stackoverflow.com/a/79692653/15167500)

### Is using `@apply` really necessary?

> Confession: The `apply` feature in Tailwind basically only exists to trick people who are put off by long lists of classes into trying the framework.
> 
> You should almost never use it 😬
> 
> Reuse your utility-littered HTML instead.
> <hr>
>
> Source: [@adamwathan](https://twitter.com/adamwathan/status/1226511611592085504), [#2](https://twitter.com/adamwathan/status/1559250403547652097), [#3](https://x.com/adamwathan/status/1890406016291938701)

Starting with v4, the TailwindCSS has a clear and firm stance: whenever possible, external use of `@apply` should be avoided, and instead you should rely on native utilities and variables.

The primary goal of TailwindCSS is to eliminate the need for writing custom CSS when it comes to styling. When you declare a component, you inject the styling directly into the HTML class attribute within the component file. In many cases, this makes the use of `@apply` excessive and unnecessary.

* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule @apply"](https://stackoverflow.com/a/79449440/15167500)
* [How to use `@apply` in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)

### CSS nesting with TailwindCSS

> How to use nested CSS classes in Tailwind CSS v4.1

The additional question mentioned in the title is absurd and unanswerable. Nesting is a development feature of CSS itself, available without any framework or preprocessor.

* [CSS nesting](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting)

TailwindCSS v4 aligns its browser support with the 2023 baseline. This means that everything browsers delivered natively in CSS by the 2023 baseline (or earlier) can be used without increasing the minimum browser versions required by our project due to v4.

* [TailwindCSS v4: Compatibility and Browser support](https://tailwindcss.com/docs/compatibility#browser-support)

CSS nesting is universally available in all browsers from the 2023 baseline onwards, so it will definitely work as long as the visitor meets the minimum browser versions required for v4.

* [Can I use CSS nesting?](https://caniuse.com/css-nesting) - Yep, from Baseline 2023.
