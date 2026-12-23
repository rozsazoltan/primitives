# Stack Overflow Question 79426231 — Answers

- Question ID: 79426231
- Question title: CSS files have a lot of unwanted code after running npm run build
- Question URL: https://stackoverflow.com/questions/79426231/css-files-have-a-lot-of-unwanted-code-after-running-npm-run-build
- Question author: Sanket P Bhamre
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79426248
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79426231/css-files-have-a-lot-of-unwanted-code-after-running-npm-run-build/79426248#79426248
- Question author: Sanket P Bhamre

### Answer Markdown

The solution lies in your Webpack configuration.

You are associating PostCSS (and thus TailwindCSS by `"postcss-loader"`)  and the SASS preprocessor (by `"sass-loader"`) with your CSS files. However, starting from v4, TailwindCSS has removed support for preprocessors, reasoning that it can handle their functionality itself, providing faster and better performance.

So, in the Webpack configuration, don't use the `"sass-loader"` anymore.

See:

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

* [`tailwindlabs/tailwindcss` #15716 by RobinMalfait:<br>Migration tool doesn't recognize .scss files](https://github.com/tailwindlabs/tailwindcss/issues/15716#issuecomment-2619593290) - GitHub

Simply put, TailwindCSS v4 removes the need for Sass and other preprocessors. The TailwindCSS v4 ecosystem can independently provide the functionality that these preprocessors offered.


### Automatic Source Detection

By the way, a useful note: starting from v4, Tailwind has auto source detection, and it's good to have a `.gitignore` folder to disable the analysis of the `node_modules` folder, see here:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
