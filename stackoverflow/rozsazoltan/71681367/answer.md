# Stack Overflow Question 71681367 — Answers

- Question ID: 71681367
- Question title: React Native - Tailwind CSS autocomplete in VSCode for twrnc package
- Question URL: https://stackoverflow.com/questions/71681367/react-native-tailwind-css-autocomplete-in-vscode-for-twrnc-package
- Question author: Pushprajsinh Chudasama
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79525636
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71681367/react-native-tailwind-css-autocomplete-in-vscode-for-twrnc-package/79525636#79525636
- Question author: Pushprajsinh Chudasama

### Answer Markdown

As others have suggested, use [TailwindCSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss). However, for hinting within special attributes or functions, custom configuration is required. By default, hints will only appear in HTML class and `className` attributes, but this can be extended to JavaScript functions, additional HTML attributes, or even custom regex patterns.

Specifically, for displaying hints when passing parameters in functions, up until v0.14.9, could only reference them using regex by `classRegex`. However, from v0.14.10 onward, this was extended with a simpler `classFunctions` setting.

Specifically, for the `twrnc` package, I would follow the settings below based on the different IntelliSense versions.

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
