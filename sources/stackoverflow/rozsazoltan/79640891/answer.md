# Stack Overflow Question 79640891 — Answers

- Question ID: 79640891
- Question title: Detection of an external (non-package, static) source outside the project
- Question URL: https://stackoverflow.com/questions/79640891/detection-of-an-external-non-package-static-source-outside-the-project
- Question author: user21318788
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79644284
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79640891/detection-of-an-external-non-package-static-source-outside-the-project/79644284#79644284
- Question author: user21318788

### Answer Markdown

### TailwindCSS v3

Your v3 solution is correct. You need to declare the paths to external files.

**./tailwind.config.js**
```js
export default {
  content: [
    './src/**/*.{html,js,svelte,ts}', 
    '../../packages/ui/**/*.{html,js,svelte,ts}', // Specifying access to an external source
  ],
}
```

### TailwindCSS v4

In v4, this happens automatically within the project - except for paths declared in `.gitignore`.

So in v4, the `content` array from v3 is generally not existed. However, the folder you want to access is located outside the project. In this case, you can extend v4's automatic source detection by explicitly providing the required path:

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs

**./src/style.css**
```css
@import "tailwindcss";
@import "@repo/tailwind-config";

@source "../../../packages/ui"; /* Specifying access to an external source */
```

**Note**: _It's important to note that the `@source` directive expects a relative path._
