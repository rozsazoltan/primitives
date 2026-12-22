# Stack Overflow Question 64297035 — Answers

- Question ID: 64297035
- Question title: Tailwind CSS IntelliSense for VS Code gives me suggestions from another project
- Question URL: https://stackoverflow.com/questions/64297035/tailwind-css-intellisense-for-vs-code-gives-me-suggestions-from-another-project
- Question author: ajohnson10209
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79938144
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64297035/tailwind-css-intellisense-for-vs-code-gives-me-suggestions-from-another-project/79938144#79938144
- Question author: ajohnson10209

### Answer Markdown

If the two projects are unrelated, do not open them in the same VS Code workspace. Open each project separately, and the Tailwind CSS IntelliSense extension should automatically use the correct `tailwind.config.js` file.

### Using multiple Tailwind CSS projects in a single VS Code workspace

If you still need to keep multiple projects with separate Tailwind configurations in a single VS Code workspace, add the workspace-specific Tailwind CSS IntelliSense configuration to the `.vscode/settings.json` file at the root of the workspace, [as suggested by rozsazoltan](https://stackoverflow.com/a/79938137/15167500).

For example, if this is the folder you open with VS Code:

```none
workspace/
├── .vscode/
│   └── settings.json
└── projects/
    ├── project-a/
    │   └── tailwind.config.js
    └── project-b/
        └── tailwind.config.js
```

or if you open the `projects` folder directly:

```none
projects/
├── .vscode/
│   └── settings.json
├── project-a/
│   └── tailwind.config.js
└── project-b/
    └── tailwind.config.js
```

The important part is that the `.vscode/settings.json` file belongs to the workspace folder that you actually open with VS Code.

## Answer 2 of 2

- Answer ID: 79938137
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/64297035/tailwind-css-intellisense-for-vs-code-gives-me-suggestions-from-another-project/79938137#79938137
- Question author: ajohnson10209

### Answer Markdown

Early versions of IntelliSense did not properly detect the presence of the CSS file (which includes the necessary `@import "tailwindcss";` import), so an additional configuration was required:

* [Auto-completion and suggestions not working with TailwindCSS v4](https://stackoverflow.com/a/79433860/15167500) - StackOverflow

> ### Tailwind CSS v4.x (CSS entrypoints)
> For v4 projects, specify the CSS file(s) that serve as your Tailwind entrypoints.
> 
> If your project contains a single CSS entrypoint, set this option to a string:
> ```json
> "tailwindCSS.experimental.configFile": "src/styles/app.css"
> ```
> 
> For projects with multiple CSS entrypoints, use an object where each key is a file path and each value is a glob pattern (or array of patterns) representing the files it applies to:
> ```json
> "tailwindCSS.experimental.configFile": {
>   "packages/a/src/app.css": "packages/a/src/**",
>   "packages/b/src/app.css": "packages/b/src/**"
> }
> ```

> Support and improvements for TailwindCSS v4 are in progress. As of the fix in TailwindCSS Intellisense VSCode extension [since February 2025 (v0.14.3)](https://github.com/tailwindlabs/tailwindcss-intellisense/releases/tag/v0.14.3), it is possible to specify the new CSS-first configuration as a configuration file.

### Tailwind CSS v3.x (JS entrypoints)
For v3 projects, specify the `tailwind.config.js` file(s) that serve as your Tailwind entrypoints.

If your project contains a single CSS entrypoint, set this option to a string:
```json
"tailwindCSS.experimental.configFile": "tailwind.config.js"
```

For projects with multiple `tailwind.config.js` entrypoints, use an object where each key is a file path and each value is a glob pattern (or array of patterns) representing the files it applies to:
```json
"tailwindCSS.experimental.configFile": {
  "packages/a/tailwind.config.js": "packages/a/src/**",
  "packages/b/tailwind.config.js": "packages/b/src/**"
}
```
