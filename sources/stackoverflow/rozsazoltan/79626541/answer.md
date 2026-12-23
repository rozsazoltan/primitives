# Stack Overflow Question 79626541 — Answers

- Question ID: 79626541
- Question title: FilamentPHP cannot find module tailwind.config.preset with TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79626541/filamentphp-cannot-find-module-tailwind-config-preset-with-tailwindcss-v4
- Question author: subIT
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79626637
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79626541/filamentphp-cannot-find-module-tailwind-config-preset-with-tailwindcss-v4/79626637#79626637
- Question author: subIT

### Answer Markdown

## Cannot find module [...]

In this case, you either remove the `type: module` property from your `package.json` file, or you rename all related configuration files from `.js` to `.mjs` (recommended).

## TailwindCSS Version

### TailwindCSS v3

> Filament uses Tailwind CSS v3 for styling. If your project uses Tailwind CSS v4, you will unfortunately need to downgrade it to v3 to use Filament. Filament v3 can’t support Tailwind CSS v4 since it introduces breaking changes. Filament v4 will support Tailwind CSS v4.

* [Installing TailwindCSS with Filament](https://filamentphp.com/docs/3.x/actions/installation) - Filament Docs

```none
npm remove @tailwindcss/vite @tailwindcss/oxide-linux-x64-gnu
npm install tailwindcss@3 @tailwindcss/forms @tailwindcss/typography postcss postcss-nesting autoprefixer --save-dev
```

* [`filamentphp/filament` #14158 - Will v4 support Tailwind 4?](https://github.com/filamentphp/filament/discussions/14158) - GitHub

### TailwindCSS v4

You currently have TailwindCSS v3 installed. To use v4, you need to install the latest npm package, although I'm not convinced it would work as expected despite the documentation.

TailwindCSS v3 doesn't require any additional packages, but v4 does require `@tailwindcss/vite`.

```none
npm install tailwindcss@4 @tailwindcss/vite
```

* [How to use Filament with Tailwind CSS v4](https://filamentthemes.com/guides/how-to-use-filament-with-tailwind-css-v4) - FilamentThemes

## TailwindCSS with FilamentPHP

> Require the Actions package using Composer:
> ```none
> composer require filament/actions:"^3.3" -W
> ```

Based on your `composer.json` file, it appears that v3.3 of the `filament/filament` dependency is installed. This version includes the `filament/actions` package as required by the documentation. These dependencies automatically integrate the `filament/support` package, which provides the files related to Tailwind.
