# Stack Overflow Question 71695814 — Answers

- Question ID: 71695814
- Question title: TailwindCSS does not discover class names used in the NPM package
- Question URL: https://stackoverflow.com/questions/71695814/tailwindcss-does-not-discover-class-names-used-in-the-npm-package
- Question author: dave izon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79433685
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71695814/tailwindcss-does-not-discover-class-names-used-in-the-npm-package/79433685#79433685
- Question author: dave izon

### Answer Markdown

### Automatic Source Detection from TailwindCSS v4

For the TailwindCSS v4 engine, we do not need to specify the sources we use. It automatically finds them. However, it may also search in the `node_modules` folder, where it can "incorrectly" detect classes that it assumes we are using. This is how unused classes can end up in the output.

* [How classes are detected](https://tailwindcss.com/docs/detecting-classes-in-source-files#how-classes-are-detected) - TailwindCSS v4 Docs
* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs

The detection, however, takes into account the rules listed in the `.gitignore` file and ignores the paths that are blocked there. Therefore, it is always a good idea to create a `.gitignore` and block `node_modules` in it:

```
/node_modules/
```

**Important Note**: _Starting from v4.0.18 on 2025-03-28, [automatic source detection ignores `node_modules` automatically](https://stackoverflow.com/a/79424690/15167500), regardless of `.gitignore`._

But you can still specify individual sources using the [`@source`](https://tailwindcss.com/docs/functions-and-directives#source-directive) directive.

* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

**Old note** (mainly before v4.0.18): _The automatic discovery ignores the contents of `.gitignore`. It is recommended to create a `.gitignore` file and include `/node_modules/` in it. However, this will exclude all package discoveries._

### How can I discover my package named `my_package`?

Simply by using the [`@source`](https://tailwindcss.com/docs/functions-and-directives#source-directive) CSS directive through the CSS-first configuration:

```css
@import "tailwindcss";

@source "../node_modules/my_package/";
```

A related question for developers creating a component package could be:
* [All components from the UI package are included in the project's generated CSS, but I don't use every component](https://stackoverflow.com/q/79799492/15167500)

### Extra: Exclude source with CSS directive since v4.1.0

If you want to exclude a path from TailwindCSS's automatic source detection, but you don't want to add that path to your `.gitignore` file, you can use the `@source not` directive to disable it specifically for TailwindCSS.

* [`@source not` directive](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths) - TailwindCSS v4 Docs

```css
@source not "../src/bootstrap-components/";
```

Or, if for some reason you don't have and don't want to create a `.gitignore` file (e.g., for a quick reproduction), it might also be a good idea to exclude the `node_modules` folder from TailwindCSS's source detection this way. That way, you can avoid unexpected class names in your output that might be picked up from some package (including TailwindCSS itself).

```css
@import "tailwindcss";

@source not "../node_modules/";
@source "../node_modules/my_package/";
```
