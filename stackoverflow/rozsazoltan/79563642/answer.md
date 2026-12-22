# Stack Overflow Question 79563642 — Answers

- Question ID: 79563642
- Question title: .ddev, laravel, inertia Uncaught TypeError: Failed to resolve module specifier "vue". Relative references must start with either "/", "./", or "../"
- Question URL: https://stackoverflow.com/questions/79563642/ddev-laravel-inertia-uncaught-typeerror-failed-to-resolve-module-specifier
- Question author: Mateo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79566187
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79563642/ddev-laravel-inertia-uncaught-typeerror-failed-to-resolve-module-specifier/79566187#79566187
- Question author: Mateo

### Answer Markdown

TypeScript has an issue with your path declaration. Add the following configuration to your `tsconfig.json` to enable Node modules.

```json
{
  "compilerOptions": {
    "moduleResolution": "Node"
  }
}
```

Or mark the entire project as a module in the `package.json`:
```json
{
  "type": "module",
}
```
