# Stack Overflow Question 79626704 — Answers

- Question ID: 79626704
- Question title: How to configure @tailwindcss/typography plugin from TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79626704/how-to-configure-tailwindcss-typography-plugin-from-tailwindcss-v4
- Question author: himu73
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79626930
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79626704/how-to-configure-tailwindcss-typography-plugin-from-tailwindcss-v4/79626930#79626930
- Question author: himu73

### Answer Markdown

### Update (configure without `tailwind.config.js`)

I just based it on an answer written by someone else. I quickly put together a v4 reproduction in the Play environment without a config file by new `@utility` directive:

* [Tailwind Play Reproduction](https://play.tailwindcss.com/T82BHgYuUp?file=css)

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@utility prose-pink {
  @apply prose;
  & > * {
    --tw-prose-body: var(--color-pink-800);
    --tw-prose-headings: var(--color-pink-900);
  }
}
```

With this, I produce exactly the same result that the documentation recommends using a config file for:
* [Adding custom color theme for Typography](https://github.com/tailwindlabs/tailwindcss-typography#adding-custom-color-themes)

### Plugin

Starting from TailwindCSS v4, a CSS-first configuration approach is preferred. Therefore, all plugins should be integrated with TailwindCSS using the `@plugin` directive. Following the Typography documentation:

* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs
* [Typography Installation](https://github.com/tailwindlabs/tailwindcss-typography?tab=readme-ov-file#installation) - GitHub Readme

```none
npm install -D @tailwindcss/typography
```

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
```

### Configuration

In CSS-first mode, you have the option to change the default prose class name when declaring the plugin:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography" {
  className: wysiwyg; /* changed from prose to wysiwyg */
}
```

In TailwindCSS v3, however, the legacy JavaScript-based configuration (`tailwind.config.js`) allowed for custom configuration as well.

You can still do this using the `@config` directive.

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [Adding custom color themes to Typography](https://github.com/tailwindlabs/tailwindcss-typography?tab=readme-ov-file#adding-custom-color-themes) - GitHub Readme
* [Customizing the CSS to Typography](https://github.com/tailwindlabs/tailwindcss-typography?tab=readme-ov-file#customizing-the-css) - GitHub Readme

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@config "./relative/path/to/tailwind.config.js";
```

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      typography: () => ({
        // ...
      }),
    },
  },
}
```

Contrary to the documentation, by completely omitting the JavaScript-based configuration, you still have the option to customize the prose utility like this:

* [Typography upgrade to TailwindCSS v4 - @ErwannRousseau's code snippet](https://github.com/tailwindlabs/tailwindcss-typography/issues/372#issuecomment-2616848354) - GitHub

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";

@utility prose {
  --tw-prose-body: var(--color-primary);
  --tw-prose-headings: var(--color-primary);
  --tw-prose-bold: var(--color-primary);
  --tw-prose-quote-borders: var(--color-slate-300);
  --tw-prose-quotes: var(--color-muted-foreground);
  --tw-prose-code: var(--color-primary);

  code {
    &::before,
    &::after {
      display: none;
    }
    text-wrap: nowrap;
  }

  blockquote {
    font-weight: 400;
  }
}
```
