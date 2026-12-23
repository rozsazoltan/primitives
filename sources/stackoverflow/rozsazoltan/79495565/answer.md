# Stack Overflow Question 79495565 — Answers

- Question ID: 79495565
- Question title: There is no tailwind.config.ts file in tailwind 4.0, how do i configure this theme in Next.js now?
- Question URL: https://stackoverflow.com/questions/79495565/there-is-no-tailwind-config-ts-file-in-tailwind-4-0-how-do-i-configure-this-the
- Question author: Samiul Islam
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79495569
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79495565/there-is-no-tailwind-config-ts-file-in-tailwind-4-0-how-do-i-configure-this-the/79495569#79495569
- Question author: Samiul Islam

### Answer Markdown

### Install TailwindCSS with Aceternity UI

Unfortunately, after reviewing the Aceternity UI documentation, I see that they do not yet have an official guide for v4 support. Until the official version is released, you can experiment on your own. In the meantime, you can install TailwindCSS v3 by specifying the version like this:

```none
npm install tailwindcss@3
```

* [Install TailwindCSS v3 with Next.js](https://v3.tailwindcss.com/docs/guides/nextjs) - TailwindCSS v3 Docs

The documentation still incorrectly lists `npm install tailwindcss`, which has been installing v4 instead of v3 since January.

* [Install Aceternity UI with TailwindCSS v3](https://ui.aceternity.com/docs/install-tailwindcss) - Aceternity UI Docs

### TailwindCSS v4 with Next.js

Specifically for Next.js, the TailwindCSS team has published v4-compatible steps. I believe following these will help you achieve your goal:

* [Install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs

### TailwindCSS v4 Configuration

From TailwindCSS v4 onwards, a CSS-first configuration has been introduced, and the legacy JavaScript-based tailwind.config.js configuration has been removed.

* [CSS-first configuration](https://tailwindcss.com/blog/tailwindcss-v4#css-first-configuration) - TailwindCSS v4 Blog
* [Deprecated: Sass, Less and Stylus preprocessors support](https://stackoverflow.com/a/79403000/15167500) - StackOverflow
* [Automatic Source Detection from TailwindCSS v4](https://stackoverflow.com/a/79424690/15167500) - StackOverflow
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

> **CSS-First Configuration**: Customize and extend the framework directly in CSS instead of JavaScript.

With TailwindCSS v4, you have the option to omit the tailwind.config.js file. You can find many new directives, such as `@theme`, which allows you to declare your custom settings directly in your CSS file, or `@plugin`, which lets you import TailwindCSS v4-compatible plugins directly in your CSS file.

I won't list all the new directives, but you can check them out here:
* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs

However, it is still possible to use the legacy JavaScript-based configuration with the `@config` directive, like this:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79393666/15167500) - StackOverflow

**./src/style.css**
```css
@import "tailwindcss";
@config "./../tailwind.config.js";
```
