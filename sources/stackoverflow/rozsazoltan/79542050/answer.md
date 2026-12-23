# Stack Overflow Question 79542050 — Answers

- Question ID: 79542050
- Question title: TailwindCSS v4 does not apply styles in packages/components
- Question URL: https://stackoverflow.com/questions/79542050/tailwindcss-v4-does-not-apply-styles-in-packages-components
- Question author: chrilleweb
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79542066
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79542050/tailwindcss-v4-does-not-apply-styles-in-packages-components/79542066#79542066
- Question author: chrilleweb

### Answer Markdown

TailwindCSS v4 arrived with automatic source detection. This feature scans all files and searches for used class names to generate the compiled CSS. However, it ignores paths listed in the `.gitignore` file, meaning it typically skips `node_modules` directories; which is generally a good thing.

* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

To make it detect custom packages despite `node_modules` being ignored by `.gitignore`, you can use the `@source` directive as follows:

* [Explicitly registering sources](https://tailwindcss.com/docs/detecting-classes-in-source-files#explicitly-registering-sources) - TailwindCSS v4 Docs

**./src/app.css**
```css
/* detects everything except the paths in the .gitignore file */
@import "tailwindcss";

/* if node_modules is ignored in .gitignore, it is possible to perform detection in its subdirectories */
@source "../node_modules/mypackage-first";
@source "../node_modules/mypackage-second/subdirectory/etc";
```

It is important to note that the path passed to the `@source` directive is relative and should be defined based on the location of the CSS file.

If TailwindCSS doesn't detect anything, it's possible that you disabled source detection during import using `source(none)`. In this case, TailwindCSS will only scan the paths specified with the `@source` directive.

**./src/app.css**
```css
/* source(none) disables all detection, so it doesn't detect anything by default */
@import "tailwindcss" source(none);

/* in this case, it only detects the paths specified with @source */
@source "./"; /* relative path for src, since app.css in my example is located in src  */
@source "../node_modules/mypackage-first";
@source "../node_modules/mypackage-second/subdirectory/etc";
```
