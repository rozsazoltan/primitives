# Stack Overflow Question 79565867 — Answers

- Question ID: 79565867
- Question title: Could not resolve vite@"^4.0.0 || ^5.0.0" from @vitejs/plugin-vue@4.6.2 - How can install Vite ^6.2.4 from the root project?
- Question URL: https://stackoverflow.com/questions/79565867/could-not-resolve-vite4-0-0-5-0-0-from-vitejs-plugin-vue4-6-2-how-ca
- Question author: Accedix
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79565885
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79565867/could-not-resolve-vite4-0-0-5-0-0-from-vitejs-plugin-vue4-6-2-how-ca/79565885#79565885
- Question author: Accedix

### Answer Markdown

### Problem

By the way, your error is caused by the fact that `@vitejs/plugin-vue` v4.6.2 only supports Vite 4 or Vite 5 at most.

> Could not resolve dependency:<br>
> peer **vite@"^4.0.0 || ^5.0.0"** from @vitejs/plugin-vue@4.6.2

But your project requires at least v6.2.4.

> Found: **vite@6.2.5**<br>
>   **vite@"^6.2.4"** from the root project

You will encounter the incompatibility message up until `@vitejs/plugin-vue` v5.2.0. You have two options.

### 1.) If for some reason the `@vitejs/plugin-vue` version cannot be change

To specifically use `@vitejs/plugin-vue` v4, you'll need Vite v5. (If a dependency you can't control requires `@vitejs/plugin-vue` v4, it might be worth suggesting an update in the appropriate repository. Otherwise, you'll be forced to use Vite v5 as well.)

**package.json**
```json
{
  "devDependencies": {
    "@vitejs/plugin-vue": "^4.6.2",
    "vite": "^5.0.0",
  }
}
```

### 2.) Using up-to-date versions (recommended)

However, the `@vitejs/plugin-vue` plugin was updated to support Vite v6 starting from v5.2.1; in that case, use at least `@vitejs/plugin-vue` v5.2.1. (Without debug information, it's unclear who is requesting the `@vitejs/plugin-vue` dependency. If you're able to control its version, increase it to at least v5.2.1 to ensure compatibility with Vite v6.)

**package.json** (recommended)
```json
{
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.2.1",
    "vite": "^6.0.0",
  }
}
```

* [Changelog: `@vitejs/plugin-vue` v5.2.1](https://github.com/vitejs/vite-plugin-vue/blob/plugin-vue@5.2.1/packages/plugin-vue/CHANGELOG.md) - GitHub
* [`vitejs/vite-plugin-vue` PR #481: add Vite v6 peer dep](https://github.com/vitejs/vite-plugin-vue/pull/481) - GitHub
