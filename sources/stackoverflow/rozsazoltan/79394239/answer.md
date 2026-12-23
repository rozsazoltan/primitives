# Stack Overflow Question 79394239 — Answers

- Question ID: 79394239
- Question title: VSCode Tailwind CSS Intellisense autocompletion and suggestions not working after installing Tailwind v4
- Question URL: https://stackoverflow.com/questions/79394239/vscode-tailwind-css-intellisense-autocompletion-and-suggestions-not-working-afte
- Question author: DEV
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79433860
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79394239/vscode-tailwind-css-intellisense-autocompletion-and-suggestions-not-working-afte/79433860#79433860
- Question author: DEV

### Answer Markdown

Support and improvements for TailwindCSS v4 are in progress. As of the fix in TailwindCSS Intellisense VSCode extension [since February 2025 (v0.14.3)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.3), it is possible to specify the new CSS-first configuration as a configuration file.

Due to the proper v4 configuration detection, Intellisense will work the same way as in v3 without any additional settings. It remains compatible with both v3 and v4 versions simultaneously.

* [`tailwindlabs/tailwindcss-intellisense` PR #1167: Clarify how the configFile option works with v4](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1167)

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

Additionally, it no longer displays an error message if the configuration file is missing in v4.

* [`tailwindlabs/tailwindcss-intellisense` PR #1164: Don't create v4 projects for CSS files that don't look like v4 configs](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1164)

The VSCode extension can also be used for v4 projects that are not installed via NPM. This is important because the extension determines whether you are using v3 or v4 in your project based on the NPM package version by default. From now on, it can also detect the version for other installation methods (i.e., even without a package-lock.json).

* [`tailwindlabs/tailwindcss-intellisense` PR #1157: Allow v4.0 projects not installed with npm to use IntelliSense](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1157)

Since TailwindCSS no longer supports Sass, Less, or Stylus preprocessors from v4 onwards, the Intellisense extension will also not consider them starting from v4.

* [`tailwindlabs/tailwindcss-intellisense` PR #1159: Ignore preprocessor files when looking for v4 configs](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1159)
