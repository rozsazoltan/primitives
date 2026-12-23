# Stack Overflow Question 79693547 — Answers

- Question ID: 79693547
- Question title: Why is @apply underlined in my Tailwind CSS input file in VS Code?
- Question URL: https://stackoverflow.com/questions/79693547/why-is-apply-underlined-in-my-tailwind-css-input-file-in-vs-code
- Question author: idknojust
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79693787
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79693547/why-is-apply-underlined-in-my-tailwind-css-input-file-in-vs-code/79693787#79693787
- Question author: idknojust

### Answer Markdown

You've installed the [official extension](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss) - now you just need to configure it so that VSCode applies the extension’s rule set to `.css` files:

* [How to open Visual Studio Code's `settings.json` file](https://stackoverflow.com/a/65909052/15167500) - StackOverflow

**Note**: _You can add the settings directly in `settings.json`, or you can configure them via the VSCode UI by searching for the `files.associations` keyword._

```json
{
  "files.associations": {
    "*.css": "tailwindcss",
  },
}
```

* [Recommended VSCode settings for TailwindCSS IntelliSense](https://github.com/tailwindlabs/tailwindcss-intellisense?tab=readme-ov-file#recommended-vs-code-settings) - GitHub
* [Tailwind CSS v4 - Unknown at rule `@apply` in global.css](https://stackoverflow.com/a/79513027/15167500) - StackOverflow
