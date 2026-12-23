# Stack Overflow Question 76041659 — Answers

- Question ID: 76041659
- Question title: npm run dev command not working Laravel 8 + vue js 3 project
- Question URL: https://stackoverflow.com/questions/76041659/npm-run-dev-command-not-working-laravel-8-vue-js-3-project
- Question author: Narakaya
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76042097
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76041659/npm-run-dev-command-not-working-laravel-8-vue-js-3-project/76042097#76042097
- Question author: Narakaya

### Answer Markdown

### `mix` command not found - what is `mix` when i runned `dev`?

> 'mix' is not recognized as an internal or external command,
operable program or batch file.

You have declared a `dev` command in your `package.json` file, which, when invoked as `npm run dev`, runs the associated commands. In this case, the code might be:

```json
{
  "scripts": {
    "dev": "npm run development",
    "development": "mix",
  }
}
```

1. call `dev` with `npm run dev` (you runned it)
2. call `development` by `dev` (automated by associated command)
3. call `mix` by `development` (automated by associated command)
4. Get error: `mix` not found (error message on your console)

### How to can add `mix` command to project?

So, running `npm run dev` actually starts the same thing as if you entered `mix` in the console. However, the `mix` command does not exist. This is because you have not installed the `laravel-mix` package.

### **`npm install laravel-mix@latest --save-dev`**

**IMPORTANT**: Remember that just because the dependency name is listed in the package.json file doesn't mean that you have actually installed it! You can easily check this by running the `npm install` command!

<hr>

Same problem: https://stackoverflow.com/questions/65779378/mix-is-not-recognized-as-an-internal-or-external-command-in-laravel-8-new-inst
