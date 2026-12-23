# Stack Overflow Question 79460077 — Answers

- Question ID: 79460077
- Question title: react, typescript, tailwind + npm & vite - styles from tailwind config do not work
- Question URL: https://stackoverflow.com/questions/79460077/react-typescript-tailwind-npm-vite-styles-from-tailwind-config-do-not-wo
- Question author: markCos0
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79461617
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79460077/react-typescript-tailwind-npm-vite-styles-from-tailwind-config-do-not-wo/79461617#79461617
- Question author: markCos0

### Answer Markdown

### TailwindCSS v4 is backwards compatible with v3

> ### Using a JavaScript config file
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> ```
> @import "tailwindcss";
> @config "../../tailwind.config.js";
> ```

* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

The configuration setting has changed by default. However, you have the option to declare the location of your `tailwind.config.js` file using a relative path in your default CSS file so you can use it again.

##### Whats breaking changes in v4?

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Error in Tailwind CSS Implementation inside React App](https://stackoverflow.com/a/79459269/15167500)
* [v4 is backwards compatible with v3 - Using `tailwind.config.js` by `@config` directive](https://stackoverflow.com/a/79393666/15167500)
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500)
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```
