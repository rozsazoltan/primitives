# Stack Overflow Question 79633687 — Answers

- Question ID: 79633687
- Question title: Tailwind dark mode not working even after configuring — dark: classes are always active / take preference
- Question URL: https://stackoverflow.com/questions/79633687/tailwind-dark-mode-not-working-even-after-configuring-dark-classes-are-always
- Question author: Vin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79633702
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79633687/tailwind-dark-mode-not-working-even-after-configuring-dark-classes-are-always/79633702#79633702
- Question author: Vin

### Answer Markdown

I think the light mode isn't working for you either. You don't notice this because the background is white and the text is black by default. So you assume that `bg-white text-black` is working correctly, but it's not.

* [TailwindCSS dark mode can't change <html> or add class="dark" tag on production](https://stackoverflow.com/a/79423955/15167500) - StackOverflow

Since January 2025, running `npm install tailwindcss` installs the new v4 version. There have been many breaking changes compared to v3. There are many outdated guides online, so use the official documentation for a proper installation.

* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow

### TailwindCSS v3

For this, you just need to install a version-specific package; everything else remains the same:
```none
npm install tailwindcss@3
```

In this case, your legacy JavaScript-based configuration is set up correctly and will work.

> The `selector` strategy replaced the `class` strategy in Tailwind CSS v3.4.1.

* [Toggling dark mode manually](https://v3.tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v3 Docs

### TailwindCSS v4

Here you need to clarify your React setup. You likely have two options:
* If you use Next.js: Next.js works with PostCSS, so you will need the new `@tailwindcss/postcss` plugin.
* If you run React without Next.js, for example with Vite: you can skip PostCSS and use the `@tailwindcss/vite` plugin directly.

Both installation methods have been detailed previously on Stack Overflow as well.
* [**Install TailwindCSS v4 with (1.) Next.js or (2.) Vite**](https://stackoverflow.com/a/79500392/15167500) - StackOverflow
* [Install TailwindCSS v4 with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs) - TailwindCSS v4 Docs
* [Install TailwindCSS v4 with Vite & React](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Install TailwindCSS v4 with React Router](https://tailwindcss.com/docs/installation/framework-guides/react-router) - TailwindCSS v4 Docs

If you are using the new stable v4, you need to get familiar with the new CSS-first configuration, since the `tailwind.config.js` file has been deprecated by default; although it's still possible to use it, but only `theme.extend` can be applied from it.

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

To configure dark mode, you must override the dark: variant using the `@custom-variant` directive:

* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs
* [**Toggling dark mode manually**](https://tailwindcss.com/docs/dark-mode#toggling-dark-mode-manually) - TailwindCSS v4 Docs

**./src/app.css**
```css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```
