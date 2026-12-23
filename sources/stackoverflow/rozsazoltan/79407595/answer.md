# Stack Overflow Question 79407595 — Answers

- Question ID: 79407595
- Question title: Can't install TailwindCSS 4 standalone
- Question URL: https://stackoverflow.com/questions/79407595/cant-install-tailwindcss-4-standalone
- Question author: Michael
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79417968
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79407595/cant-install-tailwindcss-4-standalone/79417968#79417968
- Question author: Michael

### Answer Markdown

The [article you are referring](https://tailwindcss.com/blog/standalone-cli) to was written in 2021. TailwindCSS v4 only debuted this January 2025, so the article's `content` is outdated and was written for v3.

* [Guide for **TailwindCSS v4 Standalone** (executables)](https://stackoverflow.com/a/79805223/15167500) (without Node.js and npm)

Follow the new documentation; here are some important changes for you.

* [Get Started with Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli) TailwindCSS v4 Docs
* [Upgrade guide: Using Tailwind CLI](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v3 to v4
* [TailwindCSS v4 Alpha: Using the CLI](https://tailwindcss.com/blog/tailwindcss-v4-alpha#using-the-cli) - TailwindCSS v4-alpha release note

### Deprecated `init` process

In v4, the installation process has changed. It's now simpler. The `init` command has become obsolete and is no longer usable from v4 onwards because it's not needed anymore.

* [tailwindlabs/tailwindcss #15791 - `init` process not available](https://github.com/tailwindlabs/tailwindcss/discussions/15791#discussioncomment-11940580) - GitHub
* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [How to upgrade TailwindCSS?](https://stackoverflow.com/a/79380559/15167500) - StackOverflow
* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow

### Changed `npx tailwindcss` to `npx @tailwindcss/cli`

The command to run is now no longer `npx tailwindcss` but `npx @tailwindcss/cli`.

> PostCSS plugin and CLI are separate packages — the main `tailwindcss` package doesn't include these anymore since not everyone needs them, instead they should be installed separately using `@tailwindcss/postcss` and `@tailwindcss/cli`.
> <hr>
> 
> Source: [Open-sourcing our progress on Tailwind CSS v4.0 - Whats changed](https://tailwindcss.com/blog/tailwindcss-v4-alpha#whats-changed)

This is basically only necessary if you're not using it with a framework and want to run it from the command line. For this, a standalone `@tailwindcss/cli` package will help from v4 onwards.

```
npm install tailwindcss @tailwindcss/cli
```
