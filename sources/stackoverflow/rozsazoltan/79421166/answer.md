# Stack Overflow Question 79421166 — Answers

- Question ID: 79421166
- Question title: TailwindCSS styling is not applied
- Question URL: https://stackoverflow.com/questions/79421166/tailwindcss-styling-is-not-applied
- Question author: kerner1000
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79421171
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79421166/tailwindcss-styling-is-not-applied/79421171#79421171
- Question author: kerner1000

### Answer Markdown

In your `vite.config.js` file, you mentioned that you're using the new `@tailwindcss/postcss` package created in TailwindCSS v4, so I assume you've performed the new v4 installation. I believe you just need to review some important breaking changes. I've summarized the possible errors inferred from the code in your question.

## TailwindCSS v4

They've simplified the import process. The `init` process and the `@tailwind` directives have been deprecated.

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

### TailwindCSS v4 is backwards compatible with v3

I see that you've created the old v3 legacy JavaScript-based configuration. In v4, this is no longer necessary due to the new CSS-first configuration, but you can still use it by adding an extra `@config` directive if needed.

> ### Using a JavaScript config file
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> ```
> @config "../../tailwind.config.js";
> ```

* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

The configuration setting has changed by default. However, you have the option to declare the location of your `tailwind.config.js` file using a relative path in your default CSS file so you can use it again.

### New configuration option in v4

> **CSS-First Configuration**: Customize and extend the framework directly in CSS instead of JavaScript.

With TailwindCSS v4, you have the option to omit the tailwind.config.js file. You can find many new directives, such as @theme, which allows you to declare your custom settings directly in your CSS file, or @plugin, which lets you import TailwindCSS v4-compatible plugins directly in your CSS file.

I won't list all the new directives, but you can check them out here:
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs

### Separated PostCSS plugin for TailwindCSS

> In v3, the `tailwindcss` package was a PostCSS plugin, but in v4 the PostCSS plugin lives in a dedicated `@tailwindcss/postcss` package.

Starting from v4, the `@tailwindcss/postcss` plugin has been separated from the TailwindCSS package, as it is not needed by everyone. You need to install this separate plugin and reference it from v4 to load TailwindCSS through PostCSS, like this:

```none
npm install tailwindcss @tailwindcss/postcss postcss
```

**postcss.config.mjs**
```js
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  }
}
```

 * [Get Start TailwindCSS using PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
 * [Upgrade guide: Using PostCSS](https://tailwindcss.com/docs/upgrade-guide#using-postcss)

### Deprecated PostCSS plugins from TailwindCSS v4 onwards

I see that you've installed and are using the `autoprefixer` plugin. In fact, with the new PostCSS plugin created for v4, there's no need for a separate `autoprefixer` anymore.

> Additionally, in v4 imports and vendor prefixing is now handled for you automatically, so you can remove `postcss-import` and `autoprefixer` if they are in your project.

Thanks to the structure of this separate plugin, you no longer need to use the autoprefixer and postcss-import packages.

```none
npm uninstall autoprefixer postcss-import
```

<hr>

## TailwindCSS v3

And if it's just the new documentation that confused you, you can also find the old v3 documentation with the old installation steps. Of course, I suggest you try v4 instead.

For a installation, you'll already be installing v4. However, if you want to install v3, use the old documentation with the following command:

```
npm install tailwindcss@3
```

* [Get started](https://v3.tailwindcss.com/docs/installation) - TailwindCSS v3 Docs
* [Cannot build frontend using Vite, TailwindCSS with PostCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
