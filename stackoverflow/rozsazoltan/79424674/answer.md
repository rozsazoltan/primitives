# Stack Overflow Question 79424674 — Answers

- Question ID: 79424674
- Question title: Unexpected token CloseSquareBracket error with TailwindCSS v4 and Parcel
- Question URL: https://stackoverflow.com/questions/79424674/unexpected-token-closesquarebracket-error-with-tailwindcss-v4-and-parcel
- Question author: Vatshal Negi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79424690
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79424674/unexpected-token-closesquarebracket-error-with-tailwindcss-v4-and-parcel/79424690#79424690
- Question author: Vatshal Negi

### Answer Markdown

### Update 2025-03-28

From TailwindCSS v4.0.18 or above among the many fixes introduced in PR #17255, node_modules is now excluded from detection by default.

> - Ignore `node_modules` by default (but can be overridden by `@source not …` rules) ([#17255](https://github.com/tailwindlabs/tailwindcss/pull/17255))
> <hr>
>
> Source: [TailwindCSS v4 Changelog](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md)

> All the default rules for auto source detection.
> 
> This includes:
> 
> - Ignoring common content directories like `.git` and `node_modules`
> - Ignoring file extensions we definitely don't want to include like `.css` and `.scss`
> - Ignoring common binary file extensions like `.png` and `.jpg`
> - Ignoring common files like `yarn.lock` and `package-lock.json`
> <hr>
> 
> Source: [Disabled paths by default from v4.0.18](https://github.com/tailwindlabs/tailwindcss/blob/9d4c2af7f18119c707f446c032b01dc6391ec5ff/crates/oxide/src/scanner/auto_source_detection.rs#L4-L12) - GitHub

So, the default solution is provided for the error mentioned in the question. Nevertheless, it's useful to understand the principles behind how TailwindCSS v4 automatic source detection works:

## Automatic Source Detection from TailwindCSS v4

For the TailwindCSS v4 engine, we do not need to specify the sources we use. It automatically finds them. However, it may also search in the `node_modules` folder, where it can "incorrectly" detect classes that it assumes we are using. This is how unused classes can end up in the output.

* [How classes are detected](https://tailwindcss.com/docs/detecting-classes-in-source-files#how-classes-are-detected) - TailwindCSS v4 Docs
* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs

The detection, however, takes into account the rules listed in the `.gitignore` file and ignores the paths that are blocked there. Therefore, it is always a good idea to create a `.gitignore` and block `node_modules` in it:

```
/node_modules/
```

But you can still specify individual sources using the [`@source`](https://tailwindcss.com/docs/functions-and-directives#source-directive) directive.

* [Setting your base path: `@import "tailwindcss" source("../src");`](https://tailwindcss.com/docs/detecting-classes-in-source-files#setting-your-base-path) - TailwindCSS v4 Docs
* [Disable automatic detection: `@import "tailwindcss" source(none);`](https://tailwindcss.com/docs/detecting-classes-in-source-files#disabling-automatic-detection) - TailwindCSS v4 Docs

> ### Which files are scanned
> Tailwind will scan every file in your project for class names, **except in the following cases**:
> 
> * **Files that are in your `.gitignore` file**
> * Binary files like images, videos, or zip files
> * CSS files
> * Common package manager lock files

## How to can exclude path from source detection?

### Solution #1: exclude the `node_modules` using the `.gitignore` (recommended anyway)

> I've just tried it out. Tailwind's automatic source detection will scan `node_modules` and find these invalid class-candidate look-alikes in the node-addon-api npm package and then ends up building some invalid CSS, causing the error.
> 
> You can work around this by adding a `.gitignore` to the root of the project that ignores `node_modules`.

* [`tailwindlabs/tailwindcss` #15777: TailwindCSS v4 with parcel installation method is broken](https://github.com/tailwindlabs/tailwindcss/discussions/15777)

**Important Note**: _Starting from v4.0.18 on 2025-03-28, _automatic source detection ignores `node_modules` automatically_, regardless of `.gitignore`._ See my answer at the top.

### Solution #2 from TailwindCSS v4.0.18 or above `@source not ...`

I generally don't recommend using `@source not` to block `node_modules`, as `.gitignore` is a much better option for that. (See my answer at the top.)

However, if you want to exclude a path from TailwindCSS but not from your Git repository, as of v4.0.18 (introduced in PR #17255), you can use `@source not "...";` to exclude a specific relative path from TailwindCSS automatic source detection.

* [`tailwindlabs/tailwindcss` PR #17255: Add `@source not` support](https://github.com/tailwindlabs/tailwindcss/pull/17255) - GitHub

```css
@import "tailwindcss";

@source not "../src/my-tailwind-js-plugin.js"; /* exclude */
```
