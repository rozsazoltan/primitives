# Stack Overflow Question 79521832 — Answers

- Question ID: 79521832
- Question title: How to Get TailwindCSS IntelliSense for twrnc in VSCode?
- Question URL: https://stackoverflow.com/questions/79521832/how-to-get-tailwindcss-intellisense-for-twrnc-in-vscode
- Question author: Shrabya
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79522227
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79521832/how-to-get-tailwindcss-intellisense-for-twrnc-in-vscode/79522227#79522227
- Question author: Shrabya

### Answer Markdown

### From TailwindCSS IntelliSense v0.14.10
For the TailwindCSS IntelliSense to work within the `tw` function added by [twrnc](https://www.npmjs.com/package/twrnc), you need to add the function name to [`tailwindCSS.classFunctions`](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#tailwindcssclassfunctions), like this:
```json
{
  "tailwindCSS.classFunctions": ["tw", "tw.style"]
}
```
* [PR #1258: Add `tailwindCSS.classFunctions` setting](https://github.com/tailwindlabs/tailwindcss-intellisense/pull/1258)
* [Avaliable from v0.14.10 (2025-03-20)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.10)

**Note**: _This only replaces `classRegex`; however, using `classAttributes` alongside it is still recommended._

### Until TailwindCSS IntelliSense v0.14.9
However, if you want it to work in the style attribute within an HTML structure, you need to add the following alongside the default class and className:
```json
{
  "tailwindCSS.classAttributes": [
    // ...
    "style"
  ],
}
```

Additionally, you can use the classRegex expression you mentioned to declare the hint to be requested when calling the function, based on [twrnc's recommendation](https://github.com/jaredh159/tailwind-react-native-classnames?tab=readme-ov-file#vs-code-intellisense):
```json
{
  "tailwindCSS.experimental.classRegex": [
    "tw`([^`]*)",
    ["tw.style\\(([^)]*)\\)", "'([^']*)'"]
  ]
}
```
* [twrnc's settings for TailwindCSS IntelliSense v0.14.9](https://github.com/jaredh159/tailwind-react-native-classnames?tab=readme-ov-file#vs-code-intellisense)
