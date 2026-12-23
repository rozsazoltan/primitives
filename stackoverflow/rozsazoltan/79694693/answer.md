# Stack Overflow Question 79694693 — Answers

- Question ID: 79694693
- Question title: Is "git init" required when using the TailwindCSS v4 Vite plugin?
- Question URL: https://stackoverflow.com/questions/79694693/is-git-init-required-when-using-the-tailwindcss-v4-vite-plugin
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79694694
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79694693/is-git-init-required-when-using-the-tailwindcss-v4-vite-plugin/79694694#79694694
- Question author: rozsazoltan

### Answer Markdown

This issue - where the project doesn't work before running `git init` - occurs when either your project does not include a `.gitignore` file or there are additional `.gitignore` files located in parent directories above your project root.

TailwindCSS v4 introduced automatic source detection, which relies on `.gitignore` contents to determine which files should be scanned.

* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)

In such cases, "not working" often means that the automatic source detection starts scanning too many folders and simply never finishes, because it’s analyzing a large number of files outside your project in the background.

When you initialize a repository with the `git init` command, it creates a clear boundary that prevents Tailwind from scanning for `.gitignore` rules above your project root.

* [`tailwindlabs/tailwindcss` #18405](https://github.com/tailwindlabs/tailwindcss/discussions/18405#discussioncomment-13599283)

### Alternative

You have the option to run v4 without automatic source detection. In this case, similar to v3, you need to manually specify the file paths to be scanned.

* [Disabling automatic detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection)
* [`@source` directive](https://tailwindcss.com/docs/functions-and-directives#source-directive)
* [Ignoring specific paths](https://tailwindcss.com/docs/detecting-classes-in-source-files#ignoring-specific-paths)

**./src/css/main.css**
```css
@import "tailwindcss" source(none);

@source "../pages";
@source "../components";
```

**Note**: _Basically, disabling it is not necessary at all, only if you want full control over the source selection._
