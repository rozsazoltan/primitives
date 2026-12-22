# Stack Overflow Question 79631553 — Answers

- Question ID: 79631553
- Question title: Static resource not being hotloaded
- Question URL: https://stackoverflow.com/questions/79631553/static-resource-not-being-hotloaded
- Question author: Birch
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79631635
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79631553/static-resource-not-being-hotloaded/79631635#79631635
- Question author: Birch

### Answer Markdown

### Watch sources with Tailwind CLI

I believe the TailwindCSS v4 CLI does not support the `--poll` flag.

* [`@tailwindcss/cli/src/commands/build/index.ts` Line 30-68](https://github.com/tailwindlabs/tailwindcss/blob/main/packages/%40tailwindcss-cli/src/commands/build/index.ts#L30-L68) - TailwindCSS v4
* [`tailwindlabs/tailwindcss` PR #7725 - Add an explicit `--poll` option to the CLI](https://github.com/tailwindlabs/tailwindcss/pull/7725/files#diff-a3751a8ca1ab5bdf5d4bb6b4c3861d9a81205bc01b080e57301090b6e8b34165) - TailwindCSS v3

If this is the dev command, I don't see the point of using the `--minify` flag either. By default, the CLI generates unminified CSS, so minifying it on every update is unnecessary work.

I believe the watch command should look like this:
```none
npx @tailwindcss/cli -i ./style.css -o ../resources/static/main.css --watch
```

I think a `build:css` command is also needed if you'll need minified CSS for the build.

```json
{
  "scripts": {
    "watch:css": "npx @tailwindcss/cli -i ./style.css -o ../resources/static/main.css --watch",
    "build:css": "npx @tailwindcss/cli -i ./style.css -o ../resources/static/main.css --minify"
  },
}
```

**Note**: _In this case - although it's not common - assume that the `style.css` file is located in the root of the project, directly next to the `package.json`._

Unfortunately, I can't say for sure whether the Maven plugin you're using might affect the performance, but the CLI works well by default.

* [`eirslett/frontend-maven-plugin` - npx](https://github.com/eirslett/frontend-maven-plugin?tab=readme-ov-file#npx)

### Source declaration from TailwindCSS v4

TailwindCSS v4 introduced automatic source detection, so there is no need to manually declare your content sources.

* [Detecting classes in source files](https://tailwindcss.com/docs/detecting-classes-in-source-files) - TailwindCSS v4 Docs
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

```css
@import "tailwindcss";
```

If you want to disable this behavior, you can do so when importing TailwindCSS:

* [Disabling automatic detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

```css
@import "tailwindcss" source(none);
```

After that, it makes sense to manually add sources.

* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive) - TailwindCSS v4 Docs

```css
@import "tailwindcss" source(none);
@source "../jte";
```

Automatic source detection ignores paths listed in `.gitignore` as well as the contents of node_modules, so unless you have disabled the automatic scanning, `@source` is only used to expand the scope of the automatic search.

* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs

Additionally, starting from v4.1, you can manually exclude paths using `@source not`.

* [Ignoring specific paths](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths) - TailwindCSS v4 Docs
