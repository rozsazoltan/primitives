# Stack Overflow Question 79753222 — Answers

- Question ID: 79753222
- Question title: `@import "tailwindcss";` does not work when used in a file with an `.scss` extension
- Question URL: https://stackoverflow.com/questions/79753222/import-tailwindcss-does-not-work-when-used-in-a-file-with-an-scss-exten
- Question author: Michele Bianchi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79753232
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79753222/import-tailwindcss-does-not-work-when-used-in-a-file-with-an-scss-exten/79753232#79753232
- Question author: Michele Bianchi

### Answer Markdown

Starting from TailwindCSS v4, preprocessors are no longer officially supported - it aims to function as its own preprocessor, with LightningCSS working under the hood to make this possible.

You can use TailwindCSS and SCSS in parallel, but not together. For example:
* [Example configuration TailwindCSS with SCSS](https://stackoverflow.com/a/79743713/15167500) (It's not exactly an answer for Next.js, but that's irrelevant - I believe the underlying logic is clear.)
* [Sass and TailwindCSS v4 don't work together, but can be used separately - How to use with CSS modules (`*.module.css` and `<style>`), `@reference`, `@apply`](https://stackoverflow.com/a/79767026/15167500)

> You **can use TailwindCSS and Sass side by side separately**. Create a **tailwind.css** file (important: **not an .scss** file) with content related only to TailwindCSS, for example:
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

### Recommended for TailwindCSS v4: Dropping SCSS

But the official recommendation is to drop it entirely, and its compatibility issues will not be given priority in the future:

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

### Alternative: TailwindCSS v3 with SCSS

If you want to use TailwindCSS with SCSS completely free of issues, I recommend reverting to v3. For this, you need to perform a version-specific installation and follow the old documentation:

* [TailwindCSS v3 with Vite](https://v3.tailwindcss.com/docs/guides/vite)

```none
npm uninstall @tailwindcss/vite

npm install tailwindcss@3 postcss autoprefixer
```
