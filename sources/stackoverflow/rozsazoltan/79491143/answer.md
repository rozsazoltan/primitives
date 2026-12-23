# Stack Overflow Question 79491143 — Answers

- Question ID: 79491143
- Question title: Tailwind classes not compiled for storybook in NX, module federation, react setup
- Question URL: https://stackoverflow.com/questions/79491143/tailwind-classes-not-compiled-for-storybook-in-nx-module-federation-react-setu
- Question author: Claus Marín Kaiser
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79492305
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79491143/tailwind-classes-not-compiled-for-storybook-in-nx-module-federation-react-setu/79492305#79492305
- Question author: Claus Marín Kaiser

### Answer Markdown

Storybook does not yet support v4. Based on your question, I assume you still want to use v3 rather than v4. You probably added TailwindCSS to the project out of habit or by mistake using the `npm install tailwindcss` command. However, since January, this command installs v4 (with many breaking changes) instead of the legacy v3.

### TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

Once this is done, the other steps remain unchanged: 

* [Get started with Tailwind CSS](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

### Storybook with TailwindCSS v4

Navigating to the TailwindCSS installation section in the Storybook documentation quickly reveals that - although no version number is mentioned - it only supports v3. There is no official installation guide for v4 yet.

* [Get started Storybook with TailwindCSS (v3)](https://storybook.js.org/recipes/tailwindcss) - Storybook Docs

Some related content:
* [`tailwindlabs/tailwindcss` #16451: Import external CSS](https://github.com/tailwindlabs/tailwindcss/discussions/16451#discussioncomment-12192545) - GitHub
* [How to install TailwindCSS v3](https://v3.tailwindcss.com/docs/installation) - TailwindCSS v3 Docs

For v4 breaking changes:
* [What's changed in TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500)
* [Problem installing TailwindCSS with Vite, after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500)
