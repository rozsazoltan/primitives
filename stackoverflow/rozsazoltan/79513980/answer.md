# Stack Overflow Question 79513980 — Answers

- Question ID: 79513980
- Question title: Regarding no tailwind config in nextjs project
- Question URL: https://stackoverflow.com/questions/79513980/regarding-no-tailwind-config-in-nextjs-project
- Question author: Mayank Saxena
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79514321
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79513980/regarding-no-tailwind-config-in-nextjs-project/79514321#79514321
- Question author: Mayank Saxena

### Answer Markdown

## TailwindCSS v4

To install TailwindCSS v4, please refer to the updated installation and upgrade guides. 

* [Get started with Tailwind CSS](https://tailwindcss.com/docs/installation/using-vite) - TailwindCSS v4 Docs
* [Upgrading your Tailwind CSS projects from v3 to v4](https://tailwindcss.com/docs/upgrade-guide) - TailwindCSS v4 Docs

### 1.) New CSS-first configuration (without JavaScript)

**Note**: _Starting from TailwindCSS v4, the CSS-first configuration is recommended. It continues to receive improvements. However, it is still possible to avoid it and use the legacy configuration instead. See below._

As [Wongjn mentioned, starting from v4, `tailwind.config.js` is deprecated](https://stackoverflow.com/a/79513989/15167500), and instead, you can use a CSS-first configuration with many new CSS directives.

> **CSS-First Configuration**: Customize and extend the framework directly in CSS instead of JavaScript.

* [Functions and directives](https://tailwindcss.com/docs/functions-and-directives) - TailwindCSS v4 Docs
* [New CSS-first configuration option in v4](https://stackoverflow.com/a/79383770/15167500) - StackOverflow
* [Adding Custom Styles: Customizing your theme](https://tailwindcss.com/docs/adding-custom-styles#customizing-your-theme) - TailwindCSS v4 Docs
* [`@plugin` directive](https://tailwindcss.com/docs/functions-and-directives#plugin-directive) - TailwindCSS v4 Docs

Unfortunately, the next-themes documentation currently doesn't include v4-compatible suggestions, but the TailwindCSS v4 documentation provides a solution. By using the @custom-variant directive, you can configure dark mode to apply when the parent is [data-theme="dark"]:

```css
/* CSS-first configuration from TailwindCSS v4.0.0 */
@import "tailwindcss";

@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
```

* [Wongjn: Set `dark` variant from TailwindCSS v4 for `next-themes`](https://stackoverflow.com/a/79513989/15167500) - StackOverflow
* [Using a data attribute](https://tailwindcss.com/docs/dark-mode#using-a-data-attribute) - TailwindCSS v4 Docs
* [`@custom-variant` directive](https://tailwindcss.com/docs/functions-and-directives#custom-variant-directive) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    function toggleDarkMode() {
      const body = document.body;
      
      if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
      } else {
        body.setAttribute('data-theme', 'dark');
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));
    /* or can use data-mode instead of data-theme */
    /* data-theme suggested by TailwindCSS v4 Docs */
    /* data-mode suggested by Next Themes Docs */
    </style>

    <button
      class="px-4 py-2 rounded-lg border
        bg-white dark:bg-black
        text-black dark:text-white
        cursor-pointer
      "
      onclick="toggleDarkMode()"
    >
      Toggle mode
    </button>

<!-- end snippet -->

<br>

### 2.) Legacy JavaScript-based configuration (with `tailwind.config.js`)

**Note**: _In v4, the JavaScript-based configuration is still usable, although they are working on migrating all functionality to the CSS-first configuration. Most of the legacy JavaScript-based configuration options can be found in the v3 documentation, as this option is primarily kept open for those transitioning from v3._

If you don't like this, you can still use the legacy JavaScript-based configuration in v4 with the `@config` directive:

* [`@config` directive](https://tailwindcss.com/docs/functions-and-directives#config-directive) - TailwindCSS v4 Docs
* [TailwindCSS v4 is backwards compatible with v3](https://stackoverflow.com/a/79383770/15167500) - StackOverflow

> ### Using a JavaScript config file
> JavaScript config files are still supported for backward compatibility, but they are no longer detected automatically in v4.
> 
> If you still need to use a JavaScript config file, you can load it explicitly using the @config directive:
> 
> ```css
> @config "../../tailwind.config.js";
> ```

* [Using a JavaScript config file](https://tailwindcss.com/docs/upgrade-guide#using-a-javascript-config-file) - TailwindCSS v4 Update Guide

The configuration setting has changed by default. However, you have the option to declare the location of your `tailwind.config.js` file using a relative path in your default CSS file so you can use it again.

```js
// tailwind.config.js - from TailwindCSS v3.4.1 or v4.0.0
module.exports = {
  // data-mode is used as an example, next-themes supports using any data attribute
  darkMode: ['selector', '[data-mode="dark"]']
  …
}
```

* [`next-themes` for TailwindCSS v3.4.1 or higher](https://github.com/pacocoursey/next-themes?tab=readme-ov-file#using-a-custom-selector-tailwindcss--341) - Next Themes Docs
* [Customizing the selector](https://v3.tailwindcss.com/docs/dark-mode#customizing-the-selector) - TailwindCSS v3 Docs

## Answer 2 of 2

- Answer ID: 79514163
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79513980/regarding-no-tailwind-config-in-nextjs-project/79514163#79514163
- Question author: Mayank Saxena

### Answer Markdown

Starting from January 2025, the `npm install tailwindcss` command will install the TailwindCSS v4 version. If you're working with the new stable release, it's better to follow
* [my v4-specify answer (About from _CSS-first_ and _legacy JS based_ configs for `next-themes`)](https://stackoverflow.com/a/79514321/15167500)
* and [Wongjn's answer (How to use _CSS-first_ `@custom-variant` directive for `next-themes`)](https://stackoverflow.com/a/79513989/15167500).

If you're still working with v3, it might be useful to know that the v3 installation steps have changed, and you must install it version-specifically. See more here, below.

## TailwindCSS v3

The installation of TailwindCSS v3 and v4 is different. You were expecting the v3 installation, but v4 is the new latest version. For v3 installation, use:

```
npm install -D tailwindcss@3
```

Once this is done, the other steps remain unchanged: 

* [Get started with Tailwind CSS](https://v3.tailwindcss.com/docs/guides/vite) - TailwindCSS v3 Docs

```js
// tailwind.config.js - from TailwindCSS v2 to TailwindCSS v3.4.0
module.exports = {
  darkMode: 'selector'
}
```

* [`next-themes` for TailwindCSS v2 & v3](https://github.com/pacocoursey/next-themes?tab=readme-ov-file#with-tailwindcss) - Next Themes Docs

```js
// tailwind.config.js - from TailwindCSS v3.4.1
module.exports = {
  // data-mode is used as an example, next-themes supports using any data attribute
  darkMode: ['selector', '[data-mode="dark"]']
  …
}
```

* [`next-themes` for TailwindCSS v3.4.1 or higher](https://github.com/pacocoursey/next-themes?tab=readme-ov-file#using-a-custom-selector-tailwindcss--341) - Next Themes Docs
* [Customizing the selector](https://v3.tailwindcss.com/docs/dark-mode#customizing-the-selector) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    tailwind.config = {
      darkMode: ['selector', '[data-mode="dark"]']
      // or can use data-theme instead of data-mode
      // data-theme suggested by TailwindCSS v4 Docs
      // data-mode suggested by Next Themes Docs
    }

    function toggleDarkMode() {
      const body = document.body;
      
      if (body.getAttribute('data-mode') === 'dark') {
        body.removeAttribute('data-mode');
      } else {
        body.setAttribute('data-mode', 'dark');
      }
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <button
      class="px-4 py-2 rounded-lg border
        bg-white dark:bg-black
        text-black dark:text-white
        cursor-pointer
      "
      onclick="toggleDarkMode()"
    >
      Toggle mode
    </button>

<!-- end snippet -->
