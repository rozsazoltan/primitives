# Stack Overflow Question 79425047 — Answers

- Question ID: 79425047
- Question title: sv@0.6.21 not generating a tailwind.config.js file - problem with UI libraries
- Question URL: https://stackoverflow.com/questions/79425047/sv0-6-21-not-generating-a-tailwind-config-js-file-problem-with-ui-libraries
- Question author: user19895484
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79425115
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79425047/sv0-6-21-not-generating-a-tailwind-config-js-file-problem-with-ui-libraries/79425115#79425115
- Question author: user19895484

### Answer Markdown

### How to install TailwindCSS v3

TailwindCSS v4 was recently released. Since then, running `npm install tailwindcss` installs v4 instead of v3. To install v3, use this command:

```
npm install tailwindcss@3
```

* [How to install TailwindCSS v3](https://v3.tailwindcss.com/docs/installation) - TailwindCSS v3 Docs

### How to use TailwindCSS v4 with SvelteKit

**vite.config.js**
```js
import { defineConfig } from 'vite'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
  ],
  css: {
    transformer: 'lightningcss'
  }
});
```

**style.css**
```css
@import "tailwindcss";
```

* [Get started TailwindCSS with Vite](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Get started SvelteKit with Vite](https://svelte.dev/docs/kit/@sveltejs-kit-vite) - SvelteKit Docs

### Related for Shadcn UI with TailwindCSS v3/v4

> The Shadcn installation guide is incorrect. Using `npm install tailwindcss` installs TailwindCSS v4 by default, but the guide references the v3 installation. To install v3, **you can use `npm install tailwindcss@3`** until Shadcn officially supports TailwindCSS v4. Aside from this, I believe you should be able to overcome the issue by reviewing the TailwindCSS v4 installation steps.

Some important changes in v4 have not yet been adopted by Shadcn. I wrote more about this here:
* [Integrating shadcn/ui with Tailwind CSS v4 in a Tauri Application Using Vite and React](https://stackoverflow.com/a/79423546/15167500)
* [Error Installing Shadcn UI and Tailwind CSS in React.js Project with Vite](https://stackoverflow.com/a/79394025/15167500)
* [Error: 'could not determine executable to run' when initializing Tailwind CSS with shadcn/ui](https://stackoverflow.com/a/79394751/15167500)

### What's changed from TailwindCSS v4

The init process has been deprecated. It is no longer usable as it has lost its purpose.

* [Problem installing TailwindCSS after "npx tailwindcss init -p" command](https://stackoverflow.com/a/79380522/15167500) - StackOverflow

The CSS-first configuration has been introduced with many new and useful CSS directives, eliminating the need for the tailwind.config.js file.

* [tailwind.config.js file not being generated](https://stackoverflow.com/a/79397505/15167500)
* [TailwindCSS styling is not applied](https://stackoverflow.com/a/79421171/15167500)

But the legacy JavaScript-based configuration can still be used with the @config directive.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500)

### Update 2025-02-06

Now, Shadcn officially started supporting TailwindCSS v4. See:
* [How to upgrade your Shadcn project from TailwindCSS v3 to v4](https://stackoverflow.com/a/79427955/15167500) - StackOverflow
* [Upgrade guide](https://ui.shadcn.com/docs/tailwind-v4#upgrade-your-project) - Shadcn Docs
* [`shadcn-ui/ui` #6585: Known issues](https://github.com/shadcn-ui/ui/issues/6585) - GitHub
