# Stack Overflow Question 79423511 — Answers

- Question ID: 79423511
- Question title: Integrating shadcn/ui with Tailwind CSS v4 in a Tauri Application Using Vite and React
- Question URL: https://stackoverflow.com/questions/79423511/integrating-shadcn-ui-with-tailwind-css-v4-in-a-tauri-application-using-vite-and
- Question author: IvonaK
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79423546
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79423511/integrating-shadcn-ui-with-tailwind-css-v4-in-a-tauri-application-using-vite-and/79423546#79423546
- Question author: IvonaK

### Answer Markdown

### Update 2025-02-06

Now, Shadcn officially started supporting TailwindCSS v4. See:
* [How to upgrade your Shadcn project from TailwindCSS v3 to v4](https://stackoverflow.com/a/79427955/15167500) - StackOverflow
* [Upgrade guide](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs
* [`shadcn-ui/ui` #6585: Known issues](https://github.com/shadcn-ui/ui/issues/6585) - GitHub

### Original

TL;DR: The Shadcn installation guide is incorrect. Using `npm install tailwindcss` installs TailwindCSS v4 by default, but the guide references the v3 installation. To install v3, **you can use `npm install tailwindcss@3`** until Shadcn officially supports TailwindCSS v4. Aside from this, I believe you should be able to overcome the issue by reviewing the TailwindCSS v4 installation steps.

### v4 breaking changes compared to v3

There have been several updates in TailwindCSS v4.

The installation process has changed:

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4

Some older features have been deprecated:

* [Changed `npx tailwindcss` to `npx @tailwindcss/cli`](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v4 Docs
* [Removed `npx tailwindcss init` process](https://stackoverflow.com/questions/79380514/problem-installing-tailwindcss-with-vite-after-npx-tailwindcss-init-p-comman/79380522#79380522) - StackOverflow

A CSS-first configuration has been implemented:

* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

### Changed TailwindCSS v3 installation steps

`npm i tailwindcss` installs v4 by default. To install v3, use:

```
npm install -D tailwindcss@3
```

* [TailwindCSS v3 installation guide with Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

Some related:
* [Unable to Run npx tailwindcss init -p - "Could Not Determine Executable to Run"](https://github.com/tailwindlabs/tailwindcss/discussions/15820#discussioncomment-11945417) - Github
* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
* [`shadcn/app-tailwind-v4`](https://github.com/shadcn/app-tailwind-v4) - GitHub
* [`shadcn/ui` #2996](https://github.com/shadcn-ui/ui/discussions/2996) - GitHub

### Shadcn UI installation docs (step #02)

The [Shadcn UI installation with Vite](https://ui.shadcn.com/docs/installation/vite) guides are still [based on TailwindCSS v3](https://v3.tailwindcss.com/docs/guides/vite). You can either use them with `npm install tailwindcss@3` or completely disregard them and follow the steps for TailwindCSS v4 instead:

* [Installing TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - v4 Docs (use instead of [step#02](https://ui.shadcn.com/docs/installation/vite) for TailwindCSS v4)
* [`shadcn-ui/ui` #6446: Not validating after Tailwind v4 update](https://github.com/shadcn-ui/ui/issues/6446) - GitHub
* [`shadcn-ui/ui` #6427: Upgrade to TailwindCSS v4](https://github.com/shadcn-ui/ui/issues/6427) - GitHub
* [`shadcn-ui/ui` #6585: Tailwind v4 and React 19](https://github.com/shadcn-ui/ui/issues/6585) - GitHub
