# Stack Overflow Question 71948665 — Answers

- Question ID: 71948665
- Question title: TailwindCSS IntelliSense not working in VSCode when use Play CDN without more configuration
- Question URL: https://stackoverflow.com/questions/71948665/tailwindcss-intellisense-not-working-in-vscode-when-use-play-cdn-without-more-co
- Question author: Siddhant
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79772442
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71948665/tailwindcss-intellisense-not-working-in-vscode-when-use-play-cdn-without-more-co/79772442#79772442
- Question author: Siddhant

### Answer Markdown

### Stop using the CDN!

Do not use the CDN for project development, and especially avoid including it in production.

##### Why?

The CDN generates the CSS on every single page load. This is a disadvantage for production projects because it adds extra load for every client on every page load and slows down page rendering.

Another reason is that generating TailwindCSS's CSS is not needed every time - it only needs to happen when the class names in your source files change, so it only needs to be generated once per build.

Every Tailwind plugin works this way, and a watch mode is provided for development so you don't have to manually recompile endlessly while working.

##### Alternatives
* [Tailwind CLI by npm package](https://tailwindcss.com/docs/installation/tailwind-cli)
* [Tailwind CLI without Node.js and npm](https://stackoverflow.com/a/79805223/15167500)

If you don't want to use Node and npm, then clearly it's better to choose the Standalone version. It's just an executable file that you download and run. If you choose one of these installations instead of the CDN from the start, the question wouldn't even arise, because they require at least a minimal configuration.
* [TailwindCSS v4 with Vite plugin](https://tailwindcss.com/docs/installation/using-vite)
* [TailwindCSS v4 with PostCSS plugin](https://tailwindcss.com/docs/installation/using-postcss)

If you have no issues with Node and npm, in addition to the CLI, two plugins are also available - you can use either one depending on your project.

### So why doesn't TailwindCSS IntelliSense work with the Play CDN?

The reason is that TailwindCSS IntelliSense detects the `package.json` in your project and checks the installed TailwindCSS version. Without that, it looks for a configuration file.

When using a CDN, it clearly cannot find a version number, because nothing is installed. It also won't find a configuration, because the CDN works without it - it's only published for playgrounds (for example, embedding in a StackOverflow snippet). For TailwindCSS IntelliSense to start working, you need at least a configuration. This differs between v3 and v4.

### TailwindCSS v3 CDN + IntelliSense

You need a `tailwind.config.js` with the following content:
* [Source: Tailwind CLI v3 - Step #02](https://v3.tailwindcss.com/docs/installation)
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Then, you must pass the path to this file in your VSCode configuration like this:
* [Source: VSCode Tailwind CSS Intellisense not working (e.g. autocompletion or suggestions)](https://stackoverflow.com/a/79433860/15167500)

```json
{
  "tailwindCSS.experimental.configFile": "./tailwind.config.js"
}
```

Of course, provide the correct path and customize it relative to your setup. Place the configuration project-specifically in `{your-project}/.vscode/settings.json`, so the path only applies to the current project. (You can place it globally as well, but that will affect all future projects.)

See more: [Workspace settings.json location](https://code.visualstudio.com/docs/configure/settings#_workspace-settingsjson-location)

### TailwindCSS v4 CDN + IntelliSense

You need a main CSS file, e.g., main.css, with the following content:
* [Source: Tailwind CLI v4 - Step #02](https://tailwindcss.com/docs/installation/tailwind-cli)
```css
@import "tailwindcss";
```

Then, you must pass the path to this file in your VSCode configuration like this:
* [Source: VSCode Tailwind CSS Intellisense not working (e.g. autocompletion or suggestions)](https://stackoverflow.com/a/79433860/15167500)

```json
{
  "tailwindCSS.experimental.configFile": "./css/main.css"
}
```

Of course, provide the correct path and customize it relative to your setup. Place the configuration project-specifically in `{your-project}/.vscode/settings.json`, so the path only applies to the current project. (You can place it globally as well, but that will affect all future projects.)

See more: [Workspace settings.json location](https://code.visualstudio.com/docs/configure/settings#_workspace-settingsjson-location)

### Other

* [How to install TailwindCSS IntelliSense](https://stackoverflow.com/a/79513027/15167500)
* [How to customize TailwindCSS IntelliSense](https://stackoverflow.com/a/79561483/15167500)
