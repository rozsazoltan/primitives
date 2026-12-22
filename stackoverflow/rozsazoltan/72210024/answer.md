# Stack Overflow Question 72210024 — Answers

- Question ID: 72210024
- Question title: Tailwind CSS IntelliSense extension crashes with TypeError: Cannot read properties of undefined
- Question URL: https://stackoverflow.com/questions/72210024/tailwind-css-intellisense-extension-crashes-with-typeerror-cannot-read-properti
- Question author: Daza
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79938100
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72210024/tailwind-css-intellisense-extension-crashes-with-typeerror-cannot-read-properti/79938100#79938100
- Question author: Daza

### Answer Markdown

This is a bug identified in VS Code Tailwind CSS IntelliSense, tracked in issue [tailwindlabs/tailwindcss-intellisense#1362](https://github.com/tailwindlabs/tailwindcss-intellisense/issues/1362). The fix was delivered in [PR #1363](https://github.com/tailwindlabs/tailwindcss-intellisense/pulls/1363) and released in version [v0.14.17](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.17).

Update the [extension](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) to v0.14.17 or later.

* [Update an extension manually](https://code.visualstudio.com/docs/configure/extensions/extension-marketplace#_update-an-extension-manually) - VSCode Docs
