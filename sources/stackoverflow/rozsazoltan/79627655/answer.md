# Stack Overflow Question 79627655 — Answers

- Question ID: 79627655
- Question title: Tailwind CSS grid-cols-auto not working (following YouTube tutorial)
- Question URL: https://stackoverflow.com/questions/79627655/tailwind-css-grid-cols-auto-not-working-following-youtube-tutorial
- Question author: Russelle Emmanuel Dumapal
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79627664
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79627655/tailwind-css-grid-cols-auto-not-working-following-youtube-tutorial/79627664#79627664
- Question author: Russelle Emmanuel Dumapal

### Answer Markdown

Starting from January 2025, running `npm install tailwindcss` will install the new v4 version. There are many tutorials online related to v3, but you should always follow the official documentation.

### About the `tailwind.config`

Primarily, it's a CDN extension that allows you to configure TailwindCSS without a `tailwind.config.js` file. However, this is only available up to the v3 CDN.

**Note**: _The video is too long and not very useful, so I can't watch it all the way through. Written guides are much more effective. That said, I'm guessing the video creator is using a CDN example, since it's much simpler to set up for the purpose of a short video._

> Tailwind is installed via NPM.

If you're using the v3 NPM package, use `tailwind.config.js`; from v4 onward, use the CSS-first configuration, as detailed below.

### TailwindCSS v3

For guides related to the older v3 version, you'll need to install a specific version:
```none
npm install tailwindcss@3
```

**tailwind.config.js**
```js
module.exports = {
  theme: {
    extend: {
      gridTemplateColumns: {
        'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
      }
    }
  }
}
```

* [**TailwindCSS v3 Playground (Live Example)**](https://play.tailwindcss.com/YlNqjaSxHA?file=config)

**Note**: _Use the `extend` property to avoid losing TailwindCSS’s default `grid-cols-*` classes._

* [Extending the default spacing scale](https://v3.tailwindcss.com/docs/customizing-spacing#extending-the-default-spacing-scale) - TailwindCSS v3 Docs
* [`grid-template-columns`](https://v3.tailwindcss.com/docs/grid-template-columns) - TailwindCSS v3 Docs
* [Customizing your theme](https://v3.tailwindcss.com/docs/grid-template-columns#customizing-your-theme) - TailwindCSS v3 Docs

### TailwindCSS v4

Follow one of the installation guides - Vite, PostCSS, or CLI -whichever you need:
* [Get started with TailwindCSS](https://tailwindcss.com/docs/installation/using-vite)

```none
npm install tailwindcss
```

If you want to use v4, be aware that it introduces many breaking changes. Since we don't know exactly how you're running TailwindCSS, we won't make assumptions - here are a few key points to keep in mind:
* [What's breaking changes from TailwindCSS v4?](https://stackoverflow.com/a/79383884/15167500) - StackOverflow
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs
* [Removed @tailwind directives](https://stackoverflow.com/a/79380559/15167500) - StackOverflow

It's important to emphasize that starting with v4, the legacy JavaScript-based configuration is no longer available - at least not by default. Instead, a CSS-first configuration approach has been introduced.
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [How to use custom color themes in TailwindCSS v4](https://stackoverflow.com/a/79499827/15167500) - StackOverflow
* [Theme variable namespaces](https://tailwindcss.com/docs/theme#theme-variable-namespaces) - TailwindCSS v4 Docs

Your configuration would look like this:
* [`@utility` directive](https://tailwindcss.com/docs/functions-and-directives#utility-directive) - TailwindCSS v4 Docs

```css
@import "tailwindcss";

@utility grid-cols-auto {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

* [**TailwindCSS v4 Playground (Live Example)**](https://play.tailwindcss.com/6Opscd3COR?file=css)

Related:

* [`grid-template-columns`](https://tailwindcss.com/docs/grid-template-columns) - TailwindCSS v4 Docs
* [`grid-auto-columns`](https://tailwindcss.com/docs/grid-auto-columns#using-a-custom-value) - TailwindCSS v4 Docs

### CDN installation (without NPM) - NOT RECOMMENDED

It's not recommended - especially not for a production project - I'm just demonstrating that your code works perfectly with the CDN (only with TailwindCSS v3).

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      theme: {
        gridTemplateColumns: {
          'auto': 'repeat(auto-fill, minmax(200px, 1fr))',
        },
      }
    }


<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="grid grid-cols-auto">
      <div class="bg-blue-500">Example #1</div>
      <div class="bg-blue-400">Example #2</div>
      <div class="bg-blue-300">Example #3</div>
    </div>

<!-- end snippet -->
