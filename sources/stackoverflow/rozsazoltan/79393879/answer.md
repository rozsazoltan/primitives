# Stack Overflow Question 79393879 — Answers

- Question ID: 79393879
- Question title: Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite
- Question URL: https://stackoverflow.com/questions/79393879/error-installing-shadcn-ui-and-tailwind-css-in-react-js-project-with-vite
- Question author: Jahidul Islam
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79394025
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79393879/error-installing-shadcn-ui-and-tailwind-css-in-react-js-project-with-vite/79394025#79394025
- Question author: Jahidul Islam

### Answer Markdown

### Update 2025-02-06

#### Migrate old Shadcn project
Now, Shadcn officially started supporting TailwindCSS v4. See:
* [How to upgrade your Shadcn project from TailwindCSS v3 to v4](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs
   * **[TailwindCSS upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4**
   * **[Shadcn upgrade guide](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs**
   * **[React upgrade guide](https://react.dev/blog/2024/04/25/react-19-upgrade-guide#typescript-changes) - React 18 to 19**
   * [Update your dependencies](https://ui.shadcn.com/docs/tailwind-v4#5-update-your-dependencies) - Shadcn Upgrade Guide
   * [Remove `forwardRef`](https://ui.shadcn.com/docs/tailwind-v4#6-remove-forwardref) - Shadcn Upgrade Guide
* [`shadcn-ui/ui` #6585: Known issues](https://github.com/shadcn-ui/ui/issues/6585) - GitHub

#### Start new Shadcn project with TailwindCSS v4

If you're starting a new project with Tailwind v4 and React 19, use the canary version of the command-line:

```none
npx shadcn@canary init
```

<hr>

### v4 breaking changes compared to v3

There have been several updates in TailwindCSS v4.

The installation process has changed:

* [Upgrade guide](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v3 to v4

Some older features have been deprecated:

* [Changed `npx tailwindcss` to `npx @tailwindcss/cli`](https://tailwindcss.com/docs/upgrade-guide#using-tailwind-cli) - TailwindCSS v4 Docs
* [Removed `npx tailwindcss init` process](https://stackoverflow.com/questions/79380514/problem-installing-tailwindcss-with-vite-after-npx-tailwindcss-init-p-comman/79380522#79380522) - StackOverflow
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79413059/15167500) - StackOverflow

A CSS-first configuration has been implemented:

* [CSS-first configuration instead of `tailwind.config.js`](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Docs
* [Use `@config` directive to legacy JavaScript-config](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Automatic Source Detection](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

### Changed TailwindCSS v3 installation steps

`npm i tailwindcss` installs v4 by default. To install v3, use:

```
npm install -D tailwindcss@3
```

* [TailwindCSS v3 installation guide with Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### Answers based on the above information

> Why aren't the tailwind.config.js and postcss.config.js files being generated automatically when running the installation commands?

The init process has been removed. There is no longer a need for `tailwind.config.js`, so nothing is automatically created anymore. However, you can still make it available using the `@config` directive and create it manually.

> How can I resolve the error npm ERR! could not determine executable to run when initializing Tailwind CSS or Shadcn UI?

This error typically occurs when there is an issue with the command being run, such as a missing or incorrect executable. From the context, I infer that you're trying to run the `init` process, but as I mentioned, it has been deprecated.

* [Unable to Run npx tailwindcss init -p - "Could Not Determine Executable to Run"](https://github.com/tailwindlabs/tailwindcss/discussions/15820#discussioncomment-11945417) - Github
* [Problem installing TailwindCSS with "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

> Is there a specific configuration or prerequisite I might be missing for setting up Shadcn UI in a React.js (Vite + JavaScript) project?

I think the difference between v3 and v4 is causing some confusion right now. If you go through these and cleanly install/migrate from your v3 project to the v4 version, everything should work afterward.

* [`shadcn/app-tailwind-v4`](https://github.com/shadcn/app-tailwind-v4) - GitHub
* [`shadcn/ui` #2996](https://github.com/shadcn-ui/ui/discussions/2996) - GitHub

### Shadcn UI installation docs (step #02)

* **Update**: Although the TailwindCSS v4 compatibility guide was released on 2025-02-06, the documentation still incorrectly instructs installing TailwindCSS v3 with Vite. To install v3, a version specifier (`tailwindcss@3`) must be added to the command, as `npm install tailwindcss` now defaults to the latest version, which is v4. See: [`shadcn-ui/ui` #6632](https://github.com/shadcn-ui/ui/discussions/6632).

The [Shadcn UI installation with Vite](https://ui.shadcn.com/docs/installation/vite) guides are still [based on TailwindCSS v3](https://v3.tailwindcss.com/docs/guides/vite). You can either use them with `npm install tailwindcss@3` or completely disregard them and follow the steps for TailwindCSS v4 instead:

* [Installing TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - v4 Docs (use instead of [step#02](https://ui.shadcn.com/docs/installation/vite) for TailwindCSS v4)
* [`shadcn-ui/ui` #6446: Not validating after Tailwind v4 update](https://github.com/shadcn-ui/ui/issues/6446) - GitHub
* [`shadcn-ui/ui` #6427: Upgrade to TailwindCSS v4](https://github.com/shadcn-ui/ui/issues/6427) - GitHub
* [`shadcn-ui/ui` #6585: Tailwind v4 and React 19](https://github.com/shadcn-ui/ui/issues/6585) - GitHub
