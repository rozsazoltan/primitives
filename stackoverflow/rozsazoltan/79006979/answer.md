# Stack Overflow Question 79006979 — Answers

- Question ID: 79006979
- Question title: Why is a TS80005 error showing up in my TS code?
- Question URL: https://stackoverflow.com/questions/79006979/why-is-a-ts80005-error-showing-up-in-my-ts-code
- Question author: Kishan Kumar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79007022
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79006979/why-is-a-ts80005-error-showing-up-in-my-ts-code/79007022#79007022
- Question author: Kishan Kumar

### Answer Markdown

> **TS80005**: 'require' call may be converted to an import.
>
> Category: **Suggestion**
> <hr>
> 
> Source: [microsoft/TypeScript](https://github.com/microsoft/TypeScript/blob/88809467e8761e71483e2f4948ef411d8e447188/src/compiler/diagnosticMessages.json#L7198C5-L7201C7)

This is not an error, but a suggestion. TypeScript indicates that it may be beneficial to use a more modern import based on ES6 modules.

* [microsoft/TypeScript #28825 - Allow ignoring certain TS suggestion-level diagnostic codes](https://github.com/microsoft/TypeScript/issues/28825)
* [microsoft/vscode #46590 - Allow disabling TS suggestions level diagnostics](https://github.com/microsoft/vscode/issues/46590)

### Alternative Solutions

- Ignoring suggestions: You can simply ignore the suggestions if they do not interfere with your work. Since these are not errors, they won't prevent your code from running during compilation.

- Accept suggestion: It might be worth updating your code to the ES6 style to avoid the suggestions. (It's generally a good idea to use a JavaScript build tool (e.g. Vite, Webpack, etc.) that allows you to generate any type of output code, including CommonJS, from your source code written in ES6. This way, your source code will remain fully modern and meet the current standards.)
