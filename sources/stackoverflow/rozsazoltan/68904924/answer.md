# Stack Overflow Question 68904924 — Answers

- Question ID: 68904924
- Question title: Disable VSCode Extensions in user settings
- Question URL: https://stackoverflow.com/questions/68904924/disable-vscode-extensions-in-user-settings
- Question author: Nenzo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79420073
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/68904924/disable-vscode-extensions-in-user-settings/79420073#79420073
- Question author: Nenzo

### Answer Markdown

From [November 2024 (version 1.96)](https://code.visualstudio.com/updates/v1_96#_configure-allowed-extensions), **the `extensions.allowed` setting is available**, where you can list extensions and/or publishers and specify whether you fully allow them, allow only stable versions, allow specific version numbers, **or completely block them**.

To block all extensions from a specific publisher, set the publisher ID to `false`. To block a specific extension, set the extension ID to `false`.

Important: If you use this setting, any extension not listed will be considered blocked by default. To override this behavior, you need to assign a value different from the default `false` to the `"*"` key. For example, if set to `"*": true`, VSCode will still allow the installation of extensions not on the list, and will only impose restrictions on the extensions that are listed.

```json
"extensions.allowed": {
    // Allow all extensions from the 'microsoft' publisher. If the key does not have a '.', it means it is a publisher ID.
    "microsoft": true, // ENABLE

    // Do not allow all extensions from the 'github' publisher
    "github": false, // DISABLE

    // Allow prettier extension
    "esbenp.prettier-vscode": true, // ENABLE

    // Do not allow docker extension
    "ms-azuretools.vscode-docker": false, // DISABLE
}
```

* [The full list of configuration options](https://code.visualstudio.com/docs/setup/enterprise#_configure-allowed-extensions) - VSCode Docs
