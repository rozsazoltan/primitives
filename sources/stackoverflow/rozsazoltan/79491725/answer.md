# Stack Overflow Question 79491725 — Answers

- Question ID: 79491725
- Question title: Why does `npm create vite@latest my-app -- --template react -y` trigger the npm warning: "Unknown CLI config --template"?
- Question URL: https://stackoverflow.com/questions/79491725/why-does-npm-create-vitelatest-my-app-template-react-y-trigger-the-npm
- Question author: Vishal Ravanank
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79832612
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79491725/why-does-npm-create-vitelatest-my-app-template-react-y-trigger-the-npm/79832612#79832612
- Question author: Vishal Ravanank

### Answer Markdown

I would like to extend to [papeto's answer](https://stackoverflow.com/a/79546437/15167500), who pointed out that this was a valid NPM bug that was fixed with PRs. The PR highlighted was the following:

* [`npm/cli` PR #8278 - fix(powershell): use Invoke-Expression to pass args](https://github.com/npm/cli/pull/8278)

This fix was released for [v11.4.0](https://github.com/npm/cli/blob/latest/CHANGELOG.md#1140-2025-05-15), but it was also backported to [v10.9.3](https://github.com/npm/cli/blob/release/v10/CHANGELOG.md#1093-2025-06-25) as a patch by [PR #8343](https://github.com/npm/cli/pull/8343).

So when the issue occurs, check whether your NPM version is earlier than v11.4 or v10.9.3, and if so, update it to at least the patched version.

```none
# Check your NPM version
npm -v

# Update NPM to the latest version
npm install -g npm

# Or update to a specific version (example: 11.4.0)
npm install -g npm@11.4.0
```
