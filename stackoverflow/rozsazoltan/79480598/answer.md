# Stack Overflow Question 79480598 — Answers

- Question ID: 79480598
- Question title: Visual Studio Code (PHP) tooltip transforms to real characters and the code crashes
- Question URL: https://stackoverflow.com/questions/79480598/visual-studio-code-php-tooltip-transforms-to-real-characters-and-the-code-cras
- Question author: Cipo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79481064
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79480598/visual-studio-code-php-tooltip-transforms-to-real-characters-and-the-code-cras/79481064#79481064
- Question author: Cipo

### Answer Markdown

This is a feature called `inlayHints` provided by an extension. It can definitely be found in [devsense/PHPTools](https://marketplace.visualstudio.com/items?itemName=DEVSENSE.phptools-vscode), but I can't comment on other extensions off the top of my head.

Sometimes, during copy-paste, inlay hints end up on the clipboard. If we ignore this small issue, the inlay hint can only be added to the code by double-clicking, and you can disable this by modifying the `settings.json` (or <kbd>Ctrl</kbd><kbd>,</kbd> and search `php.inlayHints.insertOnDoubleClick` and set to `false`) in VSCode:

```
{
  "php.inlayHints.insertOnDoubleClick": false,
}
```

* [Inlay Hints](https://docs.devsense.com/vscode/editor/inlay-hints/) - Devsense PHPTools Docs
