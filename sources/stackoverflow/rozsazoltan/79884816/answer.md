# Stack Overflow Question 79884816 — Answers

- Question ID: 79884816
- Question title: How to validate pnpm-workspace.yaml?
- Question URL: https://stackoverflow.com/questions/79884816/how-to-validate-pnpm-workspace-yaml
- Question author: Frederik Claus
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79884825
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79884816/how-to-validate-pnpm-workspace-yaml/79884825#79884825
- Question author: Frederik Claus

### Answer Markdown

Specifically for the `pnpm-workspace.yaml` file, the file [mentioned by @jonrsharpe](https://stackoverflow.com/questions/79884816/how-to-validate-pnpm-workspace-yaml#comment140973666_79884816) is used for validation:
* [`SchemaStore/schemastore` - `src/schemas/json/pnpm-workspace.json`](https://github.com/SchemaStore/schemastore/blob/master/src/schemas/json/pnpm-workspace.json)

### VSCode

For VSCode using [`redhat.vscode-yaml`](https://marketplace.visualstudio.com/items?itemName=redhat.vscode-yaml) extension automatically validates the YAML schemas that are published to SchemaStore. 

The plugin can be customized using the `yaml.schemas`, `yaml.schemaStore.url`, `yaml.schemaStore.enable` settings. You can associate a custom schema with a specific YAML file. By default, the SchemaStore URL points to the official open-source SchemaStore.

[![enter image description here][1]][1]

Using the [`usernamehw.errorlens`](https://marketplace.visualstudio.com/items?itemName=usernamehw.errorlens) extension, it also displays the error inline.

[![enter image description here][2]][2]

### CI

If you want to validate it from another source as well, for example in CI, then something like the `eslint-plugin-yml` plugin might be interesting for you, or a similar tool. With the proper schema - YAML pairing, it will also report errors.
* https://www.npmjs.com/package/eslint-plugin-yml


  [1]: https://i.sstatic.net/0e18ReCY.png
  [2]: https://i.sstatic.net/WiES6y8w.png
