# Stack Overflow Question 79568691 — Answers

- Question ID: 79568691
- Question title: TailwindCSS v4 does not generate certain styles when using prefix
- Question URL: https://stackoverflow.com/questions/79568691/tailwindcss-v4-does-not-generate-certain-styles-when-using-prefix
- Question author: user435421
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79569392
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79568691/tailwindcss-v4-does-not-generate-certain-styles-when-using-prefix/79569392#79569392
- Question author: user435421

### Answer Markdown

### Import

As of TailwindCSS v4, the `@tailwind` directive has been removed. So none of those declarations are needed anymore. Instead, you only need a single import at the top of your CSS file:

* [Removed `@tailwind` directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

```css
@import "tailwindcss";

@config "../../tailwind.config.js";
```

### Prefix

If you want to use a prefix, you need to include the import again at the top of the file, like this:

* [How to add `tw-` prefix to Tailwind CSS classes in a React Vite project with Tailwind CSS v4?](https://stackoverflow.com/a/79411170/15167500) - StackOverflow

```css
@import "tailwindcss" prefix(tw);

@config "../../tailwind.config.js";
```

Among my other observations, I'd note that the `mode: "jit"` setting in the config file has been deprecated since TailwindCSS v3, as JIT mode has been the default since then.

Starting from v4, if you're using the legacy JavaScript configuration, you no longer need to define `prefix: "tw"` in the config file either; as mentioned, this should now be specified during import.

Also, from TailwindCSS v4 onward, you don't need to define the content option; v4 automatically discovers your source files (excluding paths listed in `.gitignore`).

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Source Detection & JIT mode](https://stackoverflow.com/a/79494071/15167500) - This is a different type of answer, the second part might be interesting for you.

**Note**: _Make sure that the files listed in the `.gitignore` are not considered by TailwindCSS when compiling the CSS. It is possible to override the gitignore using the `@source` directive (e.g., if you want to exclude `node_modules` but need some class names from one or two packages). See more details here: [TailwindCSS v4 does not apply styles in packages/components](https://stackoverflow.com/a/79542066/15167500)._

So if you still want to use the `tailwind.config.js`, this is all you need to keep from the current configuration:

```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    colors: {
      'green': '#4287f5'
    }
  }
}
```

If you don't want to overwrite all the original TailwindCSS colors (e.g., `bg-red-500`, etc.) and just want to extend them with your own, use the `extend` property like this:

* [Extending the default spacing scale](https://v3.tailwindcss.com/docs/customizing-spacing#extending-the-default-spacing-scale) - TailwindCSS v3 Docs for Legacy JS-based configuration

```js
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        'green': '#4287f5'
      }
    }
  }
}
```

### CSS-first configuration (recommended from v4)

As of v4, you don’t actually need a tailwind.config.js anymore. So you can leave it out and use the new CSS-first configuration instead. Based on your current config file, it would look like this:

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow

```css
@import "tailwindcss" prefix(tw);

@theme {
  --color-green: #4287f5; /* extend default colors with new green, what can use as e.g. tw:bg-green */
}
```

**Note**: _In this case, there's no need for the `tailwind.config.js` anymore!_

Of course, if you don't need a prefix after all, then use it like this:

```css
@import "tailwindcss";

@theme {
  --color-green: #4287f5; /* extend default colors with new green, what can use as e.g. bg-green */
}
```

### More breaking changes from v4

Since v4, several breaking changes have been introduced; it's worth reviewing all of them.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
