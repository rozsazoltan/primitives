# Stack Overflow Question 79648792 — Answers

- Question ID: 79648792
- Question title: External components lib source from v4
- Question URL: https://stackoverflow.com/questions/79648792/external-components-lib-source-from-v4
- Question author: T00rk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79649921
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79648792/external-components-lib-source-from-v4/79649921#79649921
- Question author: T00rk

### Answer Markdown

Although you haven't shared your TailwindCSS configuration, I believe your issue is related to source declaration.

Tailwind v4 introduced automatic source detection. With this, you no longer need to manually declare the paths to your source files and folders where class names are used. However, to save resources, automatic source detection ignores paths listed in `.gitignore`, as well as the `node_modules` directory. Understandably, it also doesn't include any sources located outside the project root by default.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

The CSS-first configuration - which is now the only supported method as of v4 - provides a `@source` CSS directive that allows you to expand or restrict the list of source files. In your case, you need to expand it by adding the `src` folders from your external `libs` directory like this:

* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs

**./style.css**
```css
@import "tailwindcss";

@source "./../../libs/client/src";
@source "./../../libs/components/src";
@source "./../../libs/interfaces/src";
```

**Important**: _Note that you need to use a relative path from your main CSS file. Only include paths that actually contain files where TailwindCSS classes might be used._
