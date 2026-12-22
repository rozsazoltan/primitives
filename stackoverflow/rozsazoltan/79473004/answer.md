# Stack Overflow Question 79473004 — Answers

- Question ID: 79473004
- Question title: Adding HeroUI after creating a ReactJS application via Vite
- Question URL: https://stackoverflow.com/questions/79473004/adding-heroui-after-creating-a-reactjs-application-via-vite
- Question author: Dreamer64
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79474867
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79473004/adding-heroui-after-creating-a-reactjs-application-via-vite/79474867#79474867
- Question author: Dreamer64

### Answer Markdown

**TL;DR**: The question originally came up before official support was available. As of v2.8, HeroUI supports Tailwind CSS v4, and the documentation now correctly reflects how it works.

## Update (**2025-08**-21) - recommended for HeroUI ^v2.8

**Important**: The update content assumes that you've successfully installed TailwindCSS v4 - not v3 with old settings. If you feel that's not the case, you'll need to decide whether to use the new Vite plugin, the PostCSS plugin, the CLI, or maybe the standalone version. Install TailwindCSS v4 accordingly:
* [TailwindCSS v4 with new Vite plugin](https://tailwindcss.com/docs/installation/using-vite)
* [TailwindCSS v4 with separated PostCSS plugin](https://tailwindcss.com/docs/installation/using-postcss)
* [Guides for Frameworks](https://tailwindcss.com/docs/installation/framework-guides)
  * [Guide for React.js + Vite (or optional PostCSS)](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/framework-guides/react/vite)
  * [Guide for Vue.js + Vite (or optional PostCSS)](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/framework-guides/vue/vite)
* [Separated Tailwind CLI for v4 with Node.js and npm packages](https://tailwindcss.com/docs/installation/tailwind-cli)
  * [Standalone executable Tailwind CLI without Node.js and npm packages](https://rozsazoltan.vercel.app/docs/tailwindcss/installation/plugin-guides/cli/standalone)

If you've successfully installed v4, continue:

* [Get started HeroUI v2.8 with TailwindCSS v4](https://www.heroui.com/docs/guide/tailwind-v4)

```none
npm install @heroui/react@latest
```

Place this new `hero.ts` file wherever you like, then reference it relatively from your global CSS file.

**./src/css/hero.ts**
```js
// hero.ts
import { heroui } from "@heroui/react";
// or import from theme package if you are using individual packages.
// import { heroui } from "@heroui/theme";
export default heroui();
```

This is just an example; in your project, your main CSS file might be located elsewhere and have a different name.

**./src/css/global.css**
```css
@import "tailwindcss";

/* Note: Make sure the relative reference is correct */
/* I assumed when writing the response that they are in the same folder */
@plugin './hero.ts';
/* Note: You may need to change the path to fit your project structure */
@source '../../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}';
@custom-variant dark (&:is(.dark *));
```

Related:
* [Theme variables (configuration)](https://tailwindcss.com/docs/theme)
* [What's breaking changes from v4?](https://stackoverflow.com/a/79383884/15167500)
* [Tailwind CSS v4: more packages and new Vite support](https://rozsazoltan.vercel.app/blog/2025-05-20-tailwind-css-v4-separated-packages)
* [How to switch to a CSS-first configuration in Tailwind CSS v4 and above](https://rozsazoltan.vercel.app/blog/2025-05-25-tailwind-css-v4-css-first-configuration)

## Update (**2025-07**-15)

After the merge of HeroUI PR [#4656](https://github.com/heroui-inc/heroui/releases/tag/@heroui/react@2.8.0), support for TailwindCSS v4 became available with the release of the [v2.8.0 stable/latest (non-beta) version on 2025-07-15](https://github.com/heroui-inc/heroui/releases/tag/@heroui/react@2.8.0).

## Original (**2025-02**-28)

HeroUI does not currently officially support TailwindCSS v4.

### TailwindCSS v4

> Install the beta version of HeroUI for TailwindCSS v4 support.

* [HeroUI actively working on TailwindCSS v4 support
](https://stackoverflow.com/a/79573324/15167500) - StackOverflow
* [HeroUI with TailwindCSS v4](https://www.heroui.com/docs/guide/tailwind-v4) - HeroUI Beta Docs
* [How to use TailwindCSS with Vite](https://www.heroui.com/docs/guide/tailwind-v4#update-vite-configuration-vite-projects-only) - HeroUI Docs
* [How to use TailwindCSS with PostCSS](https://www.heroui.com/docs/guide/tailwind-v4#update-postcss-configuration) - HeroUI Docs

```none
npm install @heroui/react@beta
```

**hero.ts**
```js
import { heroui } from "@heroui/react";
export default heroui();
```

**global.css**
```css
@import "tailwindcss";
@plugin './hero.ts';
/* Note: You may need to change the path to fit your project structure */
@source '../../node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}';
@custom-variant dark (&:is(.dark *));
```

From TailwindCSS v4 onwards, using `tailwind.config.js` is insignificant, as CSS-first configuration is preferred. The content setting has been removed and replaced with automatic source detection. However, the legacy JS-based configuration can still be used via the `@config` directive.

* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

TailwindCSS v4 has automatic source detection. This means it identifies which files need to be scanned and collects the class names you use from them. This automation ignores the paths specified in the `.gitignore` file. As a result, the entire `/node_modules/` directory is most likely excluded.

* [Which files are scanned](https://tailwindcss.com/docs/detecting-classes-in-source-files#which-files-are-scanned) - TailwindCSS v4 Docs
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow

This is not an issue. You have the option to manually add the HeroUI folder as a source like this:

```css
@import "tailwindcss";
@source "../../node_modules/@heroui";
```

### TailwindCSS v3 - use this until HeroUI v2.7

However, it is important to note that HeroUI has not yet published official installation steps for TailwindCSS v4 support.

* [Installation with TailwindCSS ^3.4](https://www.heroui.com/docs/guide/installation) - HeroUI Docs
* [`hero-inc/heroui` #4644: TailwindCSS v4 support](https://github.com/heroui-inc/heroui/issues/4644) - GitHub

You can install TailwindCSS v3 using the following command and guide:

```none
npm install tailwindcss@3
```

* [Get Started with TailwindCSS v3 & Vite](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs
