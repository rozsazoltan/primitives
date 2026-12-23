# Stack Overflow Question 76233402 — Answers

- Question ID: 76233402
- Question title: How to use SCSS with Tailwind CSS?
- Question URL: https://stackoverflow.com/questions/76233402/how-to-use-scss-with-tailwind-css
- Question author: Kausar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79413082
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76233402/how-to-use-scss-with-tailwind-css/79413082#79413082
- Question author: Kausar

### Answer Markdown

### TailwindCSS v4

Starting from TailwindCSS v4, support for preprocessors has been discontinued, meaning that SASS can no longer be used with it from v4 onwards.

* [Compatibility](https://tailwindcss.com/docs/compatibility#sass-less-and-stylus)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
* [`tailwindlabs/tailwindcss` #15716 by RobinMalfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290)

### TailwindCSS v4 and Sass (works, but _independently_ of each other)

> You **can use TailwindCSS and Sass side by side separately**. Create a **tailwind.css** file (important: **not an .scss** file) with content related only to TailwindCSS, for example:
> ```css
> @import "tailwindcss";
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

### Extra: open source template

I put together an open-source template. It's difficult to implement directly in a Stack Overflow answer, but it can serve as a useful learning example for using TailwindCSS and Sass in the same project, including both global CSS, CSS modules, and style blocks.

* [**Template**: Vite (with TypeScript) + Sass + TailwindCSS v4](https://github.com/tsunamaji/templates/tree/master/vite-v7-vue-v3-sass-v1-tailwindcss-v4)
