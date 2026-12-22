# Stack Overflow Question 77697532 — Answers

- Question ID: 77697532
- Question title: serving static assets from publicdir not working
- Question URL: https://stackoverflow.com/questions/77697532/serving-static-assets-from-publicdir-not-working
- Question author: Alex
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77700804
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77697532/serving-static-assets-from-publicdir-not-working/77700804#77700804
- Question author: Alex

### Answer Markdown

### Solution

Always make sure to specify the file path accurately, referencing the file name exactly! The use of proper case-sensitive naming is mandatory.

It is important to refer to the file name exactly as it was saved. If the file is named `MyExampleFile.svg`, then referencing it as `myexamplefile.svg` will not work.

### Setting the root path for Vite

In general, it is recommended to set the root path to the root for every web project so that regardless of the subpath, we can always work with the assets folder located in the root.

```html
<base href="/">
```

### More information

- [An aside on casing and spacing](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/Dealing_with_files#an_aside_on_casing_and_spacing) - MDN Docs
- [`<base>` head element, for setting the root path](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/base) - MDN Docs
