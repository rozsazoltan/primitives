# Stack Overflow Question 79516555 — Answers

- Question ID: 79516555
- Question title: How to Install Tailwind CSS and Implement Figma Design Tokens in Optimizely CMS?
- Question URL: https://stackoverflow.com/questions/79516555/how-to-install-tailwind-css-and-implement-figma-design-tokens-in-optimizely-cms
- Question author: Jay Thakkar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79516861
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79516555/how-to-install-tailwind-css-and-implement-figma-design-tokens-in-optimizely-cms/79516861#79516861
- Question author: Jay Thakkar

### Answer Markdown

### TailwindCSS v3

From January 2025, running `npm install tailwindcss` will install the new v4 instead of the old v3. To install v3 in the usual way, use:
```none
npm install tailwindcss@3
```

* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

The installation guide for TailwindCSS v3 has also been updated:
* [Get started TailwindCSS v3 with PostCSS](https://v3.tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v3 Docs
* [Updating old (v3) installation guides - issue #1971](https://github.com/tailwindlabs/tailwindcss.com/issues/1971) - GitHub
* [Use `tailwindcss@3` in v3 docs - PR #2022](https://github.com/tailwindlabs/tailwindcss.com/pull/2022/files) - GitHub

### TailwindCSS v4

Using v4 introduces many breaking changes, so if you want to use v4, it's worth reviewing the new installation steps.

* [Get started TailwindCSS v3 with PostCSS](https://tailwindcss.com/docs/installation/using-postcss) - TailwindCSS v4 Docs
* [How to install TailwindCSS v4 with PostCSS instead of TailwindCSS v3?](https://stackoverflow.com/a/79515196/15167500) - StackOverflow
* [What's changed from v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

##### Deprecated `init` process

In v4, the installation process has changed. It's now simpler. The `init` command has become obsolete and is no longer usable from v4 onwards because it's not needed anymore.

* [tailwindlabs/tailwindcss #15791 - `init` process not available](https://github.com/tailwindlabs/tailwindcss/discussions/15791#discussioncomment-11940580) - GitHub

##### More breaking changes

* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [New CSS-first configuration option in v4 (without tailwin.config.js)](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Separated PostCSS plugin for TailwindCSS](https://stackoverflow.com/a/79415114/15167500) - StackOverflow
