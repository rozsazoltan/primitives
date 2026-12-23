# Stack Overflow Question 77251887 — Answers

- Question ID: 77251887
- Question title: Can I configure specific VSCode extensions to only be enabled based on the current language?
- Question URL: https://stackoverflow.com/questions/77251887/can-i-configure-specific-vscode-extensions-to-only-be-enabled-based-on-the-curre
- Question author: Davi França
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79420154
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77251887/can-i-configure-specific-vscode-extensions-to-only-be-enabled-based-on-the-curre/79420154#79420154
- Question author: Davi França

### Answer Markdown

### Use `extensions.allowed` list

In addition, you will have the option to create completely different User Configurations for different profiles (or only for a Default User), allowing you to take advantage of the `extensions.allowed` setting introduced in [November 2024 (version 1.96)](https://code.visualstudio.com/updates/v1_96#_configure-allowed-extensions). This lets you control the allowed and/or blocked publishers, extensions, or specific versions of them.

> The `extensions.allowed` setting contains a list of extension selectors that determine which extensions are allowed or blocked. You can specify the following types of extension selectors:
> * Allow or block all extensions from a publisher
> * Allow or block specific extensions
> * Allow specific extension versions
> * Allow specific extension versions and platforms
> * Allow only stable versions of an extension
> * Allow only stable extension versions from a publisher

* [Configure allowed extensions with `extensions.allowed`](https://code.visualstudio.com/docs/setup/enterprise#_configure-allowed-extensions) - VSCode Docs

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

### Use different profiles

Although this option has been mentioned in other answers, I would like to note that since then, you can customize your workspaces per profile and enable/disable publishers and/or extensions per profile using the `extensions.allowed` setting.

Since [July 2023 (version 1.81)](https://code.visualstudio.com/updates/v1_81#_profiles), it has been possible to manage multiple profiles. Since [September 2024 (version 1.94)](https://code.visualstudio.com/updates/v1_94#_view-folders-and-workspaces-associated-with-a-profile), it is possible to manage the folders associated with profiles created in VSCode. If you create different profiles according to the respective development environments, you can install the necessary extensions for Flutter, Python, etc., separately. After that, you can open and use the appropriate projects with their corresponding profiles.

* [Access the Profiles editor](https://code.visualstudio.com/docs/editor/profiles#_access-the-profiles-editor)
