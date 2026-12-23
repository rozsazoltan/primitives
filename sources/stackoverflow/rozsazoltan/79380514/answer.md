# Stack Overflow Question 79380514 — Answers

- Question ID: 79380514
- Question title: Tailwind CSS: "npm error could not determine executable to run"
- Question URL: https://stackoverflow.com/questions/79380514/tailwind-css-npm-error-could-not-determine-executable-to-run
- Question author: DHEERAJ KUMAR
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79380522
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79380514/tailwind-css-npm-error-could-not-determine-executable-to-run/79380522#79380522
- Question author: DHEERAJ KUMAR

### Answer Markdown

**TL;DR (for `init` process)**: _Since v4, there is [no need for a `tailwind.config.js` file](https://stackoverflow.com/a/79383770/15167500), so the **`init` process is also unnecessary**, making both outdated. Review [the v4 installation guides](https://tailwindcss.com/docs/installation/framework-guides), where the init step is not included. Or install [v3 with specifically changed guide](https://v3.tailwindcss.com/docs/installation/framework-guides)._

**TL;DR (for Tailwind CLI)**: _Previous content + In v4, Tailwind CLI was separated from the core package, so an additional package needs to be installed see below and in [How to use Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli)._

## TailwindCSS v4

TailwindCSS has just released its new v4 version, so all the older v3 documentation has become somewhat outdated.

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v3 to v4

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

* [Get started with Tailwind CSS
](https://tailwindcss.com/docs/installation/tailwind-cli) - TailwindCSS v4 Docs
* [TailwindCSS v4 Alpha: Using the CLI](https://tailwindcss.com/blog/tailwindcss-v4-alpha#using-the-cli)

### Deprecated `init` process

In v4, the installation process has changed. It's now simpler. The `init` command has become obsolete and is no longer usable from v4 onwards because it's not needed anymore.

* [tailwindlabs/tailwindcss #15791 - `init` process not available](https://github.com/tailwindlabs/tailwindcss/discussions/15791#discussioncomment-11940580) - GitHub

### Using the upgrade tool

> If you'd like to try upgrading a project from v3 to v4, you can use our upgrade tool to do the vast majority of the heavy lifting for you:
>
> ```
> npx @tailwindcss/upgrade@next
> ```

* [How to using the upgrade tool](https://tailwindcss.com/docs/upgrade-guide#using-the-upgrade-tool) - Tailwind CSS v4 Docs
* [Unable to upgrade Tailwind CSS v3 to v4](https://stackoverflow.com/a/79391651/15167500) - Related: an interesting fact about this

### Other related changes from v4

* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500)
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500)
* [`@import "tailwindcss";` does not work when used in a file with an `.scss` extension](https://stackoverflow.com/a/79753232/15167500)
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500)
* [Adding an external source or a package from within node_modules for detection](https://stackoverflow.com/a/79433685/15167500)
* [[postcss] It looks like you're trying to use tailwindcss directly as a PostCSS plugin](https://stackoverflow.com/a/79415114/15167500)

<hr>

## TailwindCSS v3

For a installation, you'll already be installing v4. However, if you want to install v3, use the old documentation with the following command:

```
npm install tailwindcss@3
```

* [Get started](https://v3.tailwindcss.com/docs/installation) - TailwindCSS v3 Docs
* [Cannot build frontend using Vite, TailwindCSS with PostCSS](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
