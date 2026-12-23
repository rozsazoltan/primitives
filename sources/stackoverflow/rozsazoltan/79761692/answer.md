# Stack Overflow Question 79761692 — Answers

- Question ID: 79761692
- Question title: Angular not detecting `@use "tailwindcss";` and other changes in `.scss` files
- Question URL: https://stackoverflow.com/questions/79761692/angular-not-detecting-use-tailwindcss-and-other-changes-in-scss-files
- Question author: Bruno Miguel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79761697
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79761692/angular-not-detecting-use-tailwindcss-and-other-changes-in-scss-files/79761697#79761697
- Question author: Bruno Miguel

### Answer Markdown

You're misunderstanding. TailwindCSS v4 is not compatible with Sass, Less, or Stylus preprocessors at all. So you cannot replace `@import "tailwindcss";` with `@use "tailwindcss";`.

* [What's breaking changes from v4](https://stackoverflow.com/a/79383884/15167500)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
  * [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
  * [Sass and TailwindCSS v4 don't work together, but can be used separately - How to use with CSS modules (`*.module.css` and `<style>`), `@reference`, `@apply`](https://stackoverflow.com/a/79767026/15167500)
  * [`tailwindlabs/tailwindcss` discussion #18333: Support Angular 20 SCSS with TailwindCSS v4](https://github.com/tailwindlabs/tailwindcss/discussions/18333#discussioncomment-14251911)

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
