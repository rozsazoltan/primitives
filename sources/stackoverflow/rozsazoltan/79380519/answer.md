# Stack Overflow Question 79380519 — Answers

- Question ID: 79380519
- Question title: How to upgrade TailwindCSS?
- Question URL: https://stackoverflow.com/questions/79380519/how-to-upgrade-tailwindcss
- Question author: Nathan30
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79380559
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79380519/how-to-upgrade-tailwindcss/79380559#79380559
- Question author: Nathan30

### Answer Markdown

> ### Removed @tailwind directives
> In v4 you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives you used in v3:
> 
> **Not supported from v4**
> ```css
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
> ```
>
> **Supported from v4**
> ```css
> @import "tailwindcss";
> ```

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TalwindCSS v3 to v4
* [Problem with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow - related to v4 upgrade
* [Unable to upgrade Tailwind CSS v3 to v4](https://stackoverflow.com/a/79391651/15167500) - StackOverflow - related to v4 upgrade
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow - related to v4 upgrade
* [Change TailwindCSS default theme with Vite](https://stackoverflow.com/a/79407141/15167500) - StackOverflow - related to v4 upgrade

## Answer 2 of 2

- Answer ID: 79403000
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79380519/how-to-upgrade-tailwindcss/79403000#79403000
- Question author: Nathan30

### Answer Markdown

Although it's not explicitly stated in the question, after reading the comments, I thought it would be better to highlight an important change here as well.

### Deprecated: preprocessors support

> ##### Sass, Less, and Stylus
> Tailwind CSS v4.0 is a full-featured CSS build tool designed for a specific workflow, and is not designed to be used with CSS preprocessors like Sass, Less, or Stylus.
> 
> Think of Tailwind CSS itself as your preprocessor — you shouldn't use Tailwind with Sass for the same reason you wouldn't use Sass with Stylus.
> 
> Since Tailwind is designed for modern browsers, you actually don't need a preprocessor for things like nesting or variables, and Tailwind itself will do things like bundle your imports and add vendor prefixes.

* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus) - TailwindCSS v4 Docs

> Sorry for the inconvenience here, however **right now we don't support migrating `.scss` or `.less` files**. Doing so would require us to be able to understand the scss/sass and less syntax to make changes. But even if we do that, Tailwind CSS v4 isn't really compatible with these files anyway.
> 
> I would recommend to see if you can rename the file(s) to `.css` and try again. You might notice that sometimes people use scss for features such as nested css, which should just work already in Tailwind CSS v4 (and modern browsers). So there is a good chance that you might not need `.scss` files at all.
> 
> Again, sorry about the inconvenience here, but if you can migrate to normal `.css` files, then upgrading using the upgrade tool should just work.

* [`tailwindlabs/tailwindcss` #15716 by Robin Malfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub

Simply put, TailwindCSS v4 removes the need for Sass and other preprocessors. The TailwindCSS v4 ecosystem can independently provide the functionality that these preprocessors offered.

> You can read about that in our [compatibility](https://tailwindcss.com/docs/compatibility) guide but the short answer is that we do not support SCSS files with the Vite plugin. If you really need it for some reason, you can try to build your own SCSS implementation with the PostCSS plugin and by controlling the execution order but both SCSS and Tailwind CSS are pre-processors that extend CSS and cause a conflict in some areas, so that's not something that we can support unfortunately.

* [`tailwindlabs/tailwindcss` #16793 by Philipp Spiess:<br>TailwindCSS v4 why ignores .scss files](https://github.com/tailwindlabs/tailwindcss/discussions/16793#discussioncomment-12311565) - GitHub

### TailwindCSS v4 and Sass (works, but _independently_ of each other)

> You **can use TailwindCSS and Sass side by side separately**. Create a **tailwind.css** file (important: **not an .scss** file) with content related only to TailwindCSS, for example in **./css/tailwind.css**:
> ```css
> @import "tailwindcss";
>
> @theme {
>   --color-neutral-0: #111;
> }
> ```
> 
> Then reference this new file in your **styles.scss** like this in **./scss/main.scss**:
> ```css
> @use "custom.scss";
>
> $primary: #42b883;
> 
> body {
>   background: $primary;
> }
> ```
>
> You need to include `styles.scss` and `tailwind.css` as separate files in the project. They must not interact with each other or be nested into one another.
>
>**main.ts**
> ```js
> import "./main.scss";
> import "./tailwind.css";
> ```

* [`tailwindlabs/tailwindcss` discussion #18364: Support Angular SCSS with TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/18364#discussioncomment-13542127)
* [How to use @apply in Tailwind v4?](https://stackoverflow.com/a/79743713/15167500)

**Note**: _So officially it's not supported and cannot be used together directly, but they can be used side by side. Keep in mind that compatibility issues between TailwindCSS and these preprocessors will not be a priority in the future._

Related:
* [Angular not detecting changes in `.scss` files](https://stackoverflow.com/a/79761697/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
* [Sass and TailwindCSS v4 don't work together, but can be used separately - How to use with CSS modules (`*.module.css` and `<style>`), `@reference`, `@apply`](https://stackoverflow.com/a/79767026/15167500)
