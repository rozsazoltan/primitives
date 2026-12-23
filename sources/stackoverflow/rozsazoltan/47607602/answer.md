# Stack Overflow Question 47607602 — Answers

- Question ID: 47607602
- Question title: How to add a @tailwind CSS rule to CSS checker
- Question URL: https://stackoverflow.com/questions/47607602/how-to-add-a-tailwind-css-rule-to-css-checker
- Question author: Steve Lee
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79551543
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/47607602/how-to-add-a-tailwind-css-rule-to-css-checker/79551543#79551543
- Question author: Steve Lee

### Answer Markdown

### TailwindCSS IntelliSense - VSCode Extension

These are custom TailwindCSS directives that CSS IDEs don't understand by default. For VSCode, use the official TailwindCSS IntelliSense extension.

As previously suggested, since v3, installing the TailwindCSS IntelliSense VSCode extension and applying additional configuration has been supported and recommended.

* [TailwindCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - VSCode Marketplace

After that, tell VSCode that you want to treat your `.css` files as TailwindCSS. You can do this in the settings under `files.associations` like this:

```json
{
  "files.associations": {
    "*.css": "tailwindcss",
    "*.scss": "tailwindcss",
  },
}
```

* [Recommended VSCode settings for TailwindCSS IntelliSense](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#recommended-vs-code-settings) - GitHub

Since these are just IDE error messages, the code will work as expected if you have properly installed TailwindCSS. However, they can be frustrating, so it is definitely recommended to use the extension.

* [Tailwind CSS v4 - Unknown at rule @plugin, @custom-variant, @theme in global.css](https://stackoverflow.com/a/79513027/15167500)

The TailwindCSS IntelliSense extension remains compatible with both v3 and v4 after the release of v4.

When using v4, an extra tailwind.config.js file is not required, but TailwindCSS must be imported for IntelliSense to automatically detect the installation.

If IntelliSense does not detect it, hints will not work, VSCode will not properly recognize TailwindCSS-specific directives, and it will generate many warnings.

To fix this issue, I have found the following solutions:

### TailwindCSS v4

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

* [VSCode Tailwind CSS Intellisense autocompletion and suggestions not working after installing Tailwind v4](https://stackoverflow.com/a/79433860/15167500)
