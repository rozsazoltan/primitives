# Stack Overflow Question 79616167 — Answers

- Question ID: 79616167
- Question title: Why tailwind-scrollbar plugin doesn't work?
- Question URL: https://stackoverflow.com/questions/79616167/why-tailwind-scrollbar-plugin-doesnt-work
- Question author: andre
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79616349
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79616167/why-tailwind-scrollbar-plugin-doesnt-work/79616349#79616349
- Question author: andre

### Answer Markdown

**TLDR**: _Due to the breaking changes introduced in v4, although you might think the plugin was successfully installed, it was actually done incorrectly - so it's not properly included in the project, which is why the specified class doesn't work as expected. To fix this, you need to use the `@plugin` directive introduced in the CSS-first configuration. See below._

Starting from TailwindCSS v4, the CLI commands have been separated into a dedicated package — which you have installed. However, along with this change, the command itself has also been updated: instead of using `npx tailwindcss`, you should now use `npx @tailwindcss/cli`.

Using the tailwindcss command alone suggests to me that you're running TailwindCSS in Standalone mode rather than using the CLI. So if you're using the CLI, I would modify the command as follows:
```json
{
  "scripts": {
    "tailwind": "npx @tailwindcss/cli -i ./src/main/resources/static/css/input.css -o ./src/main/resources/static/css/styles.css --watch"
  },
}
```

### New CSS-first configuration from v4 (recommended)

Starting from v4, the configuration has changed, and instead of using the JavaScript-based `tailwind.config.js`, now use a CSS-first configuration approach. This is what's causing the error mentioned in your question - no matter what you put into `tailwind.config.js`, it will be completely ignored. Instead, use the following:

* [New CSS-first configuration from TailwindCSS v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs
* [`tailwind-scrollbar` installation guide for v4](https://github.com/adoxography/tailwind-scrollbar?tab=readme-ov-file#installation) - Tailwind Scrollbar Readme

**./src/main/resources/static/css/input.css**
```css
@import "tailwindcss";

@plugin 'tailwind-scrollbar';

@theme {
  /* Using the attached documentation, you can add your own colors, fonts, etc. here instead of tailwind.config.js theme.extend property. */
}
```

**Note**: _The `tailwind.config.js` file can be deleted going forward, as it is no longer needed._

**Note**: _Since you haven't shared your main CSS file, I'll just note as a side comment that starting from v4, the `@tailwind` directives are deprecated and should be replaced with `@import "tailwindcss";`._

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

### How to use legacy JavaScript-based configuration

If you still prefer to stick with the legacy JavaScript-based configuration, you can do it like this:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

**./src/main/resources/static/css/input.css**
```css
@import "tailwindcss";

@config "./../../../../../tailwind.config.js";

@plugin 'tailwind-scrollbar';
```

**./tailwind.config.js**
```js
export default {
  // Starting from v4, this parameter no longer exists. Instead, you must use the @source CSS directive, but only if something isn't automatically detected by v4 due to an exclusion
  // content: ["./src/main/resources/templates/**/*.html"],

  theme: {
    extend: {
      // ...
    },
  },

  // No longer needed. Use @plugin CSS directive.
  // plugins: [],
};
```

### Automatic Source Detection

As I mentioned, starting from v4, the `content` property has been removed from the config file, so you can no longer use it. Instead, you must use the `@source` CSS directive - even alongside the config file. However, from v4 onwards, an automatic source detection feature has been integrated, which automatically scans and analyzes all source files except those listed in the `.gitignore` and the `node_modules` folder. For example, if you want to make a package detectable, the `@source` directive can be useful, as it allows you to supplement the automation with the package's file path. You can learn more about this in other more relevant questions:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### Related breaking changes

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4
