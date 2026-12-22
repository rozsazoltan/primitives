# Stack Overflow Question 79405263 — Answers

- Question ID: 79405263
- Question title: TailwindCSS v4 Build Causes No Styles to Display in Symfony (using Importmap)
- Question URL: https://stackoverflow.com/questions/79405263/tailwindcss-v4-build-causes-no-styles-to-display-in-symfony-using-importmap
- Question author: GeppettoG
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79405391
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79405263/tailwindcss-v4-build-causes-no-styles-to-display-in-symfony-using-importmap/79405391#79405391
- Question author: GeppettoG

### Answer Markdown

## SymfonyCasts: Tailwind Bundle

Since you mentioned that you are using this package, I thought it was important to check whether they have implemented the necessary changes for the TailwindCSS v4 release. Here's what I found:

* [`SymfonyCasts/tailwind-bundle` #81: TailwindCSS v4 support](https://github.com/SymfonyCasts/tailwind-bundle/issues/81) - GitHub
* [`SymfonyCasts/tailwind-bundle` PR #86: Proposal to fix Tailwind CSS v4 support](https://github.com/SymfonyCasts/tailwind-bundle/pull/86)

You can temporarily use TailwindCSS v3, but TailwindBundle will install the latest version by default.

* [Using a Different Binary Version](https://symfony.com/bundles/TailwindBundle/current/index.html#using-a-different-binary-version) - Symfony TailwindBundle Docs

> This sets the default version to 3.4.17 (the latest on the 3.x branch). This is temporary until 4.0 is supported.
> <hr>
> 
> Source: [`SymfonyCasts/tailwind-bundle` PR #83: fix: default to latest Tailwind CSS v3.x](https://github.com/SymfonyCasts/tailwind-bundle/pull/83)

Regardless of the package, it's a good idea to familiarize yourself with the changes as well.

## TailwindCSS v4

> ### Removed @tailwind directives
> In v4 you import Tailwind using a regular CSS `@import` statement, not using the `@tailwind` directives you used in v3:
> 
> **Not supported from v4**
> ```css
> @tailwind base;
> @tailwind components;
> @tailwind utilities;
> ```
>
> **Supported from v4**
> ```css
> @import "tailwindcss";
> ```

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide#removed-tailwind-directives) - TalwindCSS v3 to v4
* [Problem with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow - related to v4 upgrade
* [Unable to upgrade Tailwind CSS v3 to v4](https://stackoverflow.com/a/79391651/15167500) - StackOverflow - related to v4 upgrade
* [How to setting Tailwind CSS v4 global class?](https://stackoverflow.com/a/79383770/15167500) - StackOverflow - related to v4 upgrade
* [Deprecated: preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow - related to v4 upgrade
