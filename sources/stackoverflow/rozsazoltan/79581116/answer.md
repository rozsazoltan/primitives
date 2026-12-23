# Stack Overflow Question 79581116 — Answers

- Question ID: 79581116
- Question title: Tailwind CSS Intellisense autocomplete does not work in React+Vite project
- Question URL: https://stackoverflow.com/questions/79581116/tailwind-css-intellisense-autocomplete-does-not-work-in-reactvite-project
- Question author: IgorArnaut
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79581167
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79581116/tailwind-css-intellisense-autocomplete-does-not-work-in-reactvite-project/79581167#79581167
- Question author: IgorArnaut

### Answer Markdown

### [`tailwindCSS.experimental.configFile`](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssexperimentalconfigfile)

> This setting allows you to manually specify the CSS entrypoints (for v4 projects) or the Tailwind configuration file (for v3 projects). By default, the extension attempts to detect your project setup automatically:
> 
> * For Tailwind CSS v4: The extension scans your project for CSS files and determines the "root" CSS file.
> * For Tailwind CSS v3 (and earlier): **The extension automatically uses the first `tailwind.config.{js,cjs,mjs,ts,cts,mts}` file it finds.**
> 
> If IntelliSense is unable to detect your project, you can use this setting to define your config files manually.

### [Tailwind CSS v3.x and earlier (config files)](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssexperimentalconfigfile)

> For v3 projects and below, specify the Tailwind configuration file(s) instead.
> 
> If your project contains a single Tailwind config, set this option to a string:
> 
> ```json
> "tailwindCSS.experimental.configFile": ".config/tailwind.config.js"
> ```

To summarize, IntelliSense automatically detects whether you're using v3 or v4, as long as you're following the standard setup (using NPM installation and, in the case of v3, having a `tailwind.config.{js,cjs,mjs,ts,cts,mts}` file in the root directory).

If your `tailwind.config.{js,cjs,mjs,ts,cts,mts}` file isn't located in the root folder of your open workspace, you'll need to manually specify the correct path in your settings, either locally or at the user level, using the [`configFile`](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssexperimentalconfigfile) property.

* [VSCode Tailwind CSS Intellisense autocompletion and suggestions not working after installing Tailwind v4](https://stackoverflow.com/a/79433860/15167500) - StackOverflow

### Autocomplete everywhere

After that, autocomplete hints will automatically appear when typing inside `class="..."` or `className="..."` HTML attributes. This can be extended to also offer suggestions in JavaScript functions, objects, variables, or other attributes. I've written more about this in other questions.

* [How to Get TailwindCSS IntelliSense for twrnc in VSCode?](https://stackoverflow.com/a/79522227/15167500) - StackOverflow
* [How can I enable TailwindCSS IntelliSense outside of "className"?](https://stackoverflow.com/a/79561549/15167500) - StackOverflow
* [Displaying color boxes next to the TailwindCSS class names indicating the color, anywhere such as in class or className attributes](https://stackoverflow.com/a/79561483/15167500) - StackOverflow

### Not working TailwindCSS IntelliSense in CSS file

For VSCode to apply TailwindCSS formatting rules, additional configuration is required, as detailed in the documentation.

* [Unknown at rule `@plugin`, `@custom-variant`, `@theme` in global.css](https://stackoverflow.com/a/79513027/15167500) - StackOverflow
* [How to add a `@tailwind` CSS rule to CSS checker](https://stackoverflow.com/a/79551543/15167500) - StackOverflow
* [Adding TailwindCSS association to Vue/Svelte/Astro file to disable "css(unknownAtRules): Unknown at rule `@apply`"](https://stackoverflow.com/a/79449440/15167500) - StackOverflow
