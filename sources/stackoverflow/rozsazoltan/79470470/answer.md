# Stack Overflow Question 79470470 — Answers

- Question ID: 79470470
- Question title: Problem with VScode automatic uninstalled extension (Material theme)
- Question URL: https://stackoverflow.com/questions/79470470/problem-with-vscode-automatic-uninstalled-extension-material-theme
- Question author: Gabriel Bezerra
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79476299
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79470470/problem-with-vscode-automatic-uninstalled-extension-material-theme/79476299#79476299
- Question author: Gabriel Bezerra

### Answer Markdown

Typical Microsoft synchronization issue. Browser extensions in Edge suffer from the same problem. If one is marked as outdated but your account is still syncing, it will download on every startup, show the error message, and then disable it. The issue occurs because VSCode automatically removes the extension, which it doesn't communicate properly with the backup.

### How do I disable an extension forever?

From [November 2024 (version 1.96)](https://code.visualstudio.com/updates/v1_96#_configure-allowed-extensions), **the `extensions.allowed` setting is available**, where you can list extensions and/or publishers and specify whether you fully allow them, allow only stable versions, allow specific version numbers, **or completely block them**.

Add the extension to the list. If you don't otherwise use this default security list, items not on the list must be explicitly enabled.

```json
"extensions.allowed": {
    // Enabling extensions not on the list
    "*": true,

    // Disable extension
    "equinusocio.vsc-material-theme": false,
}
```

This way, VSCode automatically removes the extension and disables its reinstallation.

* [Disable VSCode Extensions in user settings](https://stackoverflow.com/a/79420073/15167500)

You can access it through the graphical interface as well. Open the settings by <kbd>Ctrl</kbd><kbd>,</kbd>, type `extensions.allowed` in the search bar, then click on the "Edit in settings.json" link. After that, paste the settings I provided into the JSON.

### Alternative Theme

The package mentioned in the question was likely maliciously modified, and its public repository has been removed, posing a security risk to its users. Due to this, Microsoft has blocked its usage. As an alternative, use Microsoft's official package:

* [`microsoft/vscode-themes` - MaterialKit](https://marketplace.visualstudio.com/items?itemName=ms-vscode.Theme-MaterialKit)

## Answer 2 of 2

- Answer ID: 79480427
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79470470/problem-with-vscode-automatic-uninstalled-extension-material-theme/79480427#79480427
- Question author: Gabriel Bezerra

### Answer Markdown

Use instead the version forked from the Material Theme, but a controlled and audited variant, whose source has remained open, and many unnecessary elements have been removed from it.

* https://github.com/t3dotgg/vsc-material-but-i-wont-sue-you
* https://marketplace.visualstudio.com/items?itemName=t3dotgg.vsc-material-theme-but-i-wont-sue-you

> The "cloned" (forked) extension is different in a few distinct ways:
> 
> 1. It was never shipping obfuscated code
> 2. All exec calls, web views, and client-side JS was removed
> 3. The maintainer isn't consistently engaging in malicious behavior and attempts to rewrite history
> <hr>
> 
> Source: [`microsoft/marketplace #1173 - t3dotgg`](https://github.com/microsoft/vsmarketplace/issues/1173#issuecomment-2691606445)
