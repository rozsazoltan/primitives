# Stack Overflow Question 79483144 — Answers

- Question ID: 79483144
- Question title: Page hot-update by Vite when send axios request and using @tailwindcss/vite plugin
- Question URL: https://stackoverflow.com/questions/79483144/page-hot-update-by-vite-when-send-axios-request-and-using-tailwindcss-vite-plug
- Question author: Dananime
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79483201
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79483144/page-hot-update-by-vite-when-send-axios-request-and-using-tailwindcss-vite-plug/79483201#79483201
- Question author: Dananime

### Answer Markdown

Starting from TailwindCSS v4, we can use [automatic source detection](https://stackoverflow.com/a/79424690/15167500) by default. **Actually, this is currently causing the whole issue, as it reviews as many files as possible, unfortunately including the JSON files.**

* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs

Although it's not clearly stated in the question, I assume that the request is triggering some file modification. This could cause TailwindCSS to recompile the CSS, which in turn triggers a page refresh via Vite's Hot Update.

* [`tailwindlabs/tailwindcss` #16764: When I modify a source file, Vite always Hot Update](https://github.com/tailwindlabs/tailwindcss/issues/16764)

To modify this behavior, we need to disable the watching of certain files/folders by adding a minimal Vite plugin:

```js
import type { Plugin } from 'vite'
import path from 'node:path'

export default function preventTailwindReload(
  directories: string[]
): Plugin {
  return {
    name: 'vite-prevent-tailwind-reload',
    handleHotUpdate({ file, modules }) {
      const currentDir = process.cwd();
      const relativeDir = path.dirname(path.relative(currentDir, file));

      if (directories.includes(relativeDir)) {
        return [...modules[0]?.importers ?? [], ...modules.slice(1)]
      }
    }
  }
}
```

* Plugin source: [wcshds's comment from #16764](https://github.com/tailwindlabs/tailwindcss/issues/16764#issuecomment-2683571902)

Use plugin, like this:

```js
import { defineConfig } from 'vite'
import preventTailwindReload from './path/to/preventTailwindReload.js'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    preventTailwindReload([
      './first/excluded/folder/path',
      './second',
      // etc.
    ]),
    tailwindcss(),
  ],
})
```

### Alternative: Disable Automatic Source Detection

Starting from TailwindCSS v4, we can use automatic source detection by default. This reviews all sources and updates the compiled CSS when changes are made. It only excludes the paths listed in `.gitignore`. Currently, there is no way to exclude other sources that are not listed in `.gitignore`.

* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs
* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs

However, it is possible to disable automatic source detection and instead define all required paths using `@source` directives (which can exclude files updated by Axios requests). This way, there is no need to exclude hot-updates for files updated by Axios requests.

* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

Therefore, by following the sources, you can completely disable the default source using `none`, or set the default source to the folder where you store only the files necessary for the frontend (those that use TailwindCSS classes).

The path provided to the directive is relative and should be specified from the location of the CSS file.

You can append additional paths to this using the `@source` directive, like this:

`./src/css/style.css`
```css
@import "tailwindcss" source(none);

@source "./../js"; /* js and views folders just my example */
@source "./../views";
```

And if the file modified by the Axios request is, for example, stored in `./src/json`, then it won't be included in the TailwindCSS source, so its changes won't be monitored.

Unfortunately, a directive opposite to `@source` is not currently available, although I have made a [suggestion in #16764](https://github.com/tailwindlabs/tailwindcss/issues/16764#issuecomment-2696827772) to introduce a directive for excluding a file path:

> Currently, only the contents of `.gitignore` are not taken into account in v4. However, I would love to see a solution similar to the `@source` directive for excluding certain sources.

## Answer 2 of 2

- Answer ID: 79877696
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79483144/page-hot-update-by-vite-when-send-axios-request-and-using-tailwindcss-vite-plug/79877696#79877696
- Question author: Dananime

### Answer Markdown

As of April 01, 2025, with the **v4.1.0** release, the `@source not` directive became available as an automatic source detection manipulator, which allows us to exclude certain glob patterns or paths from discovery. So you can easily exclude JSON files as well.

* [`tailwindlabs/tailwindcss` PR #17255: Add `@source not` support](https://github.com/tailwindlabs/tailwindcss/pull/17147) - GitHub

If you can clearly identify the files that Vite hot-reload modifies, you can exclude those files from automatic source detection, so updates to them won't trigger hot reload. However, it's important to note that if you store TailwindCSS classes in those files, the TailwindCSS interpreter will not discover them.

**./src/css/style.css**
```css
@import "tailwindcss";

@source not "./data/*.json";
@source not "./path/to/**/*.json";
@source not "./path/to/**/*.{json,csv,xml}";
```

Or you can completely disable source detection, and in that case, if unnecessary paths get injected again in some way, you can still ignore them:

**./src/css/style.css**
```css
@import "tailwindcss" source(none);

@source "./src";
@source not "./src/**/*.json";
```
