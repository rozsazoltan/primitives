# Stack Overflow Question 79386415 — Answers

- Question ID: 79386415
- Question title: Error: 'could not determine executable to run' when initializing Tailwind CSS with shadcn/ui
- Question URL: https://stackoverflow.com/questions/79386415/error-could-not-determine-executable-to-run-when-initializing-tailwind-css-wi
- Question author: Haflan Nisthar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79394751
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79386415/error-could-not-determine-executable-to-run-when-initializing-tailwind-css-wi/79394751#79394751
- Question author: Haflan Nisthar

### Answer Markdown

### Update 2025-02-06

Now, Shadcn officially started supporting TailwindCSS v4. See:
* [How to upgrade your Shadcn project from TailwindCSS v3 to v4](https://stackoverflow.com/a/79427955/15167500) - StackOverflow
* [Upgrade guide](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs
* [`shadcn-ui/ui` #6585: Known issues](https://github.com/shadcn-ui/ui/issues/6585) - GitHub

### Original

We've discussed `shadcn/ui` in more detail, which, as of today, does not officially support v4. That is, the steps required for v4 installation are not present in its documentation.

> The [Shadcn UI installation with Vite](https://ui.shadcn.com/docs/installation/vite) guides are still [based on TailwindCSS v3](https://v3.tailwindcss.com/docs/guides/vite). You can either use them with `npm install tailwindcss@3` or completely disregard them and follow the steps for TailwindCSS v4 instead:
> 
> * [Installing TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - v4 Docs (use instead of [step#02](https://ui.shadcn.com/docs/installation/vite) for TailwindCSS v4)
> * [`shadcn-ui/ui` #6446](https://github.com/shadcn-ui/ui/issues/6446) - GitHub
> * [`shadcn-ui/ui` #6585: Tailwind v4 and React 19](https://github.com/shadcn-ui/ui/issues/6585) - GitHub

* [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500) - StackOverflow

Recently, we updated the v3 documentation with the TailwindCSS team. The new v3 installation is:
```
npm install tailwindcss@3
```
However, this was not reflected in the `shadcn/ui` documentation.

If you install TailwindCSS with this command, you'll be installing v3, and you can follow the old installation procedure. In other cases, you will be installing v4, which can be installed using the guide linked above and can be understood.

* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow
