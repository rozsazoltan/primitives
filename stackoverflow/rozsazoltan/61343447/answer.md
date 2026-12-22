# Stack Overflow Question 61343447 — Answers

- Question ID: 61343447
- Question title: Tailwind CSS IntelliSense plugin just isn't working on my VSCode
- Question URL: https://stackoverflow.com/questions/61343447/tailwind-css-intellisense-plugin-just-isnt-working-on-my-vscode
- Question author: Daze
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79808707
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61343447/tailwind-css-intellisense-plugin-just-isnt-working-on-my-vscode/79808707#79808707
- Question author: Daze

### Answer Markdown

A few people have mentioned it, but to summarize, I think it's important to highlight the correct installation of the IntelliSense extension, which also involves associating it with CSS files:

* [Tailwind CSS v4 - Unknown at rule `@plugin`, `@custom-variant`, `@theme`, `@utility`, `@variant`, `@apply`, `@source`, `@reference` in global.css](https://stackoverflow.com/a/79513027/15167500) - StackOverflow

> [...], tell VSCode that you want to treat your `.css` files as TailwindCSS. You can do this in the settings under `files.associations` like this:
> 
> ```json
> {
>   "files.associations": {
>     "*.css": "tailwindcss",
>   },
> }
> ```

As for whether this configuration should be set at the _workspace_ or _user_ level, the answer is: whichever works better for you. See:

> By default (User Setting), Tailwind is enabled everywhere (`USERPATH/settings.json` > `"files.associations": {"*.css": "tailwindcss"}`), and if I happen not to use it somewhere, I disable it in that specific workspace (`.vsocde/settings.json` > `"files.associations": {"*.css": "css"}`). Each person chooses according to their preference, either in the user `settings.json` (<kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>P</kbd> -- "Open User Settings") or the workspace `.vscode/settings.json`.

Starting with TailwindCSS v4, the use of [`tailwind.config.js` was removed](https://stackoverflow.com/a/79383770/15167500) and replaced with a CSS-first configuration approach. This means configuration should now be defined directly in the main CSS file using the new syntax.

Early versions of IntelliSense did not properly detect the presence of the CSS file (which includes the necessary `@import "tailwindcss";` import), so an additional configuration was required:

* [Auto-completion and suggestions not working with TailwindCSS v4](https://stackoverflow.com/a/79433860/15167500) - StackOverflow

> ### Tailwind CSS v4.x (CSS entrypoints)
> For v4 projects, specify the CSS file(s) that serve as your Tailwind entrypoints.
> 
> If your project contains a single CSS entrypoint, set this option to a string:
> ```json
> "tailwindCSS.experimental.configFile": "src/styles/app.css"
> ```
> 
> For projects with multiple CSS entrypoints, use an object where each key is a file path and each value is a glob pattern (or array of patterns) representing the files it applies to:
> ```json
> "tailwindCSS.experimental.configFile": {
>   "packages/a/src/app.css": "packages/a/src/**",
>   "packages/b/src/app.css": "packages/b/src/**"
> }
> ```

> Support and improvements for TailwindCSS v4 are in progress. As of the fix in TailwindCSS Intellisense VSCode extension [since February 2025 (v0.14.3)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.3), it is possible to specify the new CSS-first configuration as a configuration file.

So, you either need the experimental configuration that correctly points to your main CSS file, or you must use at least version 0.14.3 of the extension for TailwindCSS v4.

**Note**: _The `tailwindCSS.experimental.configFile` experimental setting can also be used for v3 if your `tailwind.config.js` is located in a special location rather than in the root of your project._

## Answer 2 of 2

- Answer ID: 79808734
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/61343447/tailwind-css-intellisense-plugin-just-isnt-working-on-my-vscode/79808734#79808734
- Question author: Daze

### Answer Markdown

After installing the [official TailwindCSS IntelliSense VSCode extension](https://stackoverflow.com/a/79513027/15167500), you should follow these troubleshooting steps to ensure nothing interferes with its functionality.

If you’re having issues getting the IntelliSense features to activate, there are a few things you can check:

> -  You [must have `tailwindcss` installed in your workspace](https://stackoverflow.com/a/79383884/15167500) via `npm`, `pnpm`, or `yarn`.  The extension will then attempt to detect your Tailwind CSS configuration, which can be located in one of the following (ed. note: _the question also points out that it's important to perform a proper installation before you start using the extension, so make sure that any TailwindCSS utility works correctly in your project, regardless of the extension_):
>     - For Tailwind CSS **v4** projects, configuration defined directly within your main CSS file using directives like `@import "tailwindcss";` and `@theme { ... }`. Preprocessor files like Less, Sass, or Stylus are not supported. A `.css` file is **required** for IntelliSense to function.
>     - For Tailwind CSS **v3 and earlier**, a Tailwind CSS config file in your workspace whose name matches (`tailwind.config.{js,cjs,mjs,ts,cts,mts}`), or a stylesheet that points to a config file via `@config`.
> - Make sure your VS Code **settings aren’t causing** your stylesheet or your Tailwind CSS config file to be hidden/ignored, for example **via the `files.exclude`, `files.watcherExclude`,  or `tailwindCSS.files.exclude` settings**. (ed. note: _this is understandable, since the extension can't access hidden files - but that access is necessary for discovering and reading the file, as the extension will suggest utilities based on your own configuration_)
> - Take a look at the [language server output by running the `Tailwind CSS: Show Output` command from the command palette](https://stackoverflow.com/a/79808707/15167500). This may show errors that are preventing the extension from activating. (ed. note: _this is important so that VSCode can later interpret TailwindCSS's special syntax_)
> - **For projects with multiple installations of Tailwind CSS**, multiple config files, or several stylesheets with `@import "tailwindcss"` [**we recommend using the `tailwindCSS.experimental.configFile`**](https://stackoverflow.com/a/79433860/15167500) setting to explicitly state your stylesheet or config paths. (ed. note: _this is required even if you store your configuration file in a non-standard location or it has a special extension - in that case, you need to set the path manually_)
> <hr>
> 
> Source: [Readme of `tailwindlabs/tailwindcss-intellisense`](https://github.com/tailwindlabs/tailwindcss-intellisense/blob/main/packages/vscode-tailwindcss/README.md)
