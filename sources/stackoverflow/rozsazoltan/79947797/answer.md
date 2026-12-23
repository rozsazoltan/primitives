# Stack Overflow Question 79947797 — Answers

- Question ID: 79947797
- Question title: TailwindCSS CLI v4.3.0 is generating boilerplate classes
- Question URL: https://stackoverflow.com/questions/79947797/tailwindcss-cli-v4-3-0-is-generating-boilerplate-classes
- Question author: Thomas the Programmer
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 3

- Answer ID: 79947847
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79947797/tailwindcss-cli-v4-3-0-is-generating-boilerplate-classes/79947847#79947847
- Question author: Thomas the Programmer

### Answer Markdown

> I don't know why it's generating so many lines on the CLI then.

The only difference between the [Tailwind CSS online Playground](https://play.tailwindcss.com/) and the [Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) (or Tailwind CSS Standalone executables [[1]](https://github.com/tailwindlabs/tailwindcss/releases/latest) [[2]](https://stackoverflow.com/a/79805223/15167500) [[3]](https://github.com/verzly/tailwindcss)) is the environment.

Online, it processes a single file with the HTML written inside it. The CLI, however, can use source detection to analyze all files in your project and generate output CSS for the entire project.

So the issue is related to the "[automatic source detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned)" introduced in v4.

### Source handling from Tailwind CSS v4

Tailwind CSS always generates optimized output. It works by scanning your source files, finding the class names you use, for example relative, grid, and so on, and then generating the corresponding classes for the final output.

Since Tailwind CSS v4, automatic source detection is available. By default, it excludes the node_modules directory, as well as all files and directories listed in `.gitignore`. If you want to extend this, you can use `@source` to add extra paths, or `@source not` to exclude paths.
```css
@import "tailwindcss";

/* IMPORTANT: always should use relative paths */
@source "./../test.html"; /* can add files */
@source "./../views";     /* or can add folders */

/* can ignore folders or files */
@source not "./../views/cache";
@source not "./../../dist";
@source not "./example.html";
```

If you see too many "unnecessary" classes, it may be because Tailwind CSS also sees source files that you do not actually want to treat as sources. In that case, either your `.gitignore` is not defined correctly, or you need to refine the sources manually. Unfortunately, the question does not include a proper reproduction, but this is the direction you should investigate.

It is worth checking whether you are properly ignoring your project's cache directories, such as `node_modules`, `dist`, `vendor`, `storage\framework\views`, `target`, or similar directories, depending on the programming language and stack.

Tailwind CSS v4 relies on `.gitignore` even if the workspace has not been initialized as a Git repository, so you should create the file either way. It does not use a separate configuration file.

References:
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
  * [`@source` directive](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path)
  * [`@source not` directive](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
  * [Detection of an external (non-package, static) source outside the project](https://stackoverflow.com/a/79644284/15167500)
  * [External components lib source from v4](https://stackoverflow.com/a/79649921/15167500)

### Disable automatic source detection

You can also completely disable automatic source detection. In that case, you need to manually add every required file and directory with `@source`:

**./src/css/input.css** (with **./src/test.html**)
```css
/* Disable automatic source detection via "source(none)" */
@import "tailwindcss" source(none);

@source "./../test.html";
@source "./../views";
```

References:
* [Disabling automatic detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection)
* [Disable automatic source detection when use `@tailwind utilities`](https://stackoverflow.com/q/79828901/15167500)

## Answer 2 of 3

- Answer ID: 79950202
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79947797/tailwindcss-cli-v4-3-0-is-generating-boilerplate-classes/79950202#79950202
- Question author: Thomas the Programmer

### Answer Markdown

### Up to v4.3.0

Up to v4.3.0, automatic source detection did not exclude the standalone executable itself by default. So if you use the standalone CLI in v4.3.0 or earlier and keep it inside the project directory, you need to ignore it manually using `@source not` or `.gitignore`, as [rozsazoltan's earlier answer suggested](https://stackoverflow.com/a/79947847/15167500), although not specifically for the CLI file.

### From v4.3.1

Starting from v4.3.1, Tailwind CSS source detection automatically excludes its own standalone executable from source detection as well, so you no longer need to handle this manually.

* [`tailwindlabs/tailwindcss` issue #20134 - Prevent Tailwind CSS executables from detecting themselves as sources](https://github.com/tailwindlabs/tailwindcss/issues/20134)
* [`tailwindlabs/tailwindcss` PR #20139 - Ignore the standalone CLI](https://github.com/tailwindlabs/tailwindcss/pull/20139)

## Answer 3 of 3

- Answer ID: 79948336
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79947797/tailwindcss-cli-v4-3-0-is-generating-boilerplate-classes/79948336#79948336
- Question author: Thomas the Programmer

### Answer Markdown

It is not clear which exact part of the generated CSS bothers you.

In addition to the required classes, Tailwind CSS also ships some necessary default styles called Preflight. You can find these styles in `@layer base`, while your optimized generated utility classes are in `@layer utilities`. The related variables are in `@layer theme`.

These layers also have a priority order, where the `utilities` layer containing the Tailwind CSS classes has the highest priority in the end.

If you do not need Preflight, you can disable it. Use this instead of `@import "tailwindcss";`:
```css
@layer theme, base, components, utilities;

@import "tailwindcss/theme.css" layer(theme);
/* @import "tailwindcss/preflight.css" layer(base); */
@import "tailwindcss/utilities.css" layer(utilities);
```

References:
* [How to disable Preflight in Tailwind CSS](https://stackoverflow.com/a/79430661/15167500)
* [Preflight](https://tailwindcss.com/docs/preflight)
