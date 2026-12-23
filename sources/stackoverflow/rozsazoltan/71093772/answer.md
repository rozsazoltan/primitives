# Stack Overflow Question 71093772 — Answers

- Question ID: 71093772
- Question title: How to truncate text in TailwindCSS?
- Question URL: https://stackoverflow.com/questions/71093772/how-to-truncate-text-in-tailwindcss
- Question author: A Little Girl
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79547838
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/71093772/how-to-truncate-text-in-tailwindcss/79547838#79547838
- Question author: A Little Girl

### Answer Markdown

_Although there are many correct solutions, not many address the introduction of new features and referencing documentation for the minimum version designation._

## `line-clamp-{number}`

### TailwindCSS v4.0.0 or higher

In v4, many fixed declared values have been replaced with dynamic values. As a result, `line-clamp` now accepts **any number** and **none** instead of the predefined values (1, 2, 3, 4, 5, 6, none) that were standard in v3.

|Class|Styles|
|---|---|
|`line-clamp-<number>`|`overflow: hidden;`<br>`display: -webkit-box;`<br>`-webkit-box-orient: vertical;`<br>`-webkit-line-clamp: <number>;`|
|`line-clamp-none`|`overflow: visible;`<br>`display: block;`<br>`-webkit-box-orient: horizontal;`<br>`-webkit-line-clamp: unset;`|

* [Typography: `line-clamp`](https://tailwindcss.com/docs/line-clamp) - TailwindCSS v4 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Line Clamp Example</h2>
      <p class="line-clamp-2 text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

### TailwindCSS [v3.3.0](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md#330---2023-03-27) or higher

In [v3.3.0](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md#330---2023-03-27), the contents of `@tailwindcss/line-clamp` were integrated into the TailwindCSS core through PRs [#10768](https://github.com/tailwindlabs/tailwindcss/pull/10768), [#10876](https://github.com/tailwindlabs/tailwindcss/pull/10876), and [#10862](https://github.com/tailwindlabs/tailwindcss/pull/10862).

By default, it is only available with the **fixed values 1, 2, 3, 4, 5, 6**, and **none**.

* [Typography: `line-clamp`](https://v3.tailwindcss.com/docs/line-clamp) - TailwindCSS v3 Docs
* [Add `line-clamp` utilities from `@tailwindcss/line-clamp` to core](https://github.com/tailwindlabs/tailwindcss/pull/10768) - Github

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com/3.3.0"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Line Clamp Example</h2>
      <p class="line-clamp-2 text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

### TailwindCSS [v3.2.7](https://github.com/tailwindlabs/tailwindcss/blob/main/CHANGELOG.md#327---2023-02-16) or lower (official plugin, or CDN inline plugin)

There is no built-in functionality here; instead, we can use the standalone official plugin `@tailwindcss/line-clamp` to achieve the desired functionality.

* [Multi-line truncation with `@tailwindcss/line-clamp`](https://tailwindcss.com/blog/multi-line-truncation-with-tailwindcss-line-clamp) - TailwindCSS Blog from January 2021
* [`@tailwindcss/line-clamp` package](https://www.npmjs.com/package/@tailwindcss/line-clamp/v/0.1.0) - npmjs.com

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    /**
     * CDN @tailwindcss/line-clamp
     */
    const lineClampPlugin = () => {
      const baseStyles = {
        overflow: "hidden", display: "-webkit-box", "-webkit-box-orient": "vertical"
      };

      const plugin = tailwind.plugin(function ({ matchUtilities, addUtilities, theme, variants }) {
        matchUtilities(
          {
            "line-clamp": (value) => ({ ...baseStyles, "-webkit-line-clamp": value.toString() })
          },
          { values: theme("lineClamp") }
        );
        addUtilities(
          [
            { ".line-clamp-none": { "-webkit-line-clamp": "unset" } }
          ],
          variants("lineClamp")
        );
      }, 
      {
        theme: {
          lineClamp: {1: "1", 2: "2", 3: "3", 4: "4", 5: "5", 6: "6"}
        },
        variants: {
          lineClamp: ["responsive"]
        }
      });
      
      return plugin;
    }

    tailwind.config = {
      plugins: [
        lineClampPlugin(),
      ],
    }

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com/3.2.7"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Line Clamp Example</h2>
      <p class="line-clamp-2 text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

**Note**: _I can't install external plugins via CDN, so I wrote a copy of `@tailwindcss/line-clamp`. If you happen to be using v3.2.7 or an earlier version and don't want many dependencies, you can inject the plugin without any dependencies using the CDN example I provided. To install the plugin, you can follow the attached [2021 official blog post](https://tailwindcss.com/blog/multi-line-truncation-with-tailwindcss-line-clamp)._

<hr><br>

## `truncate`

### TailwindCSS v2, v3, v4 or higher

It’s possible that `truncate` might work for your goals. The difference between `line-clamp` and `truncate` is that **`truncate` always cuts off the result to 1 line**, whereas with `line-clamp`, you can specify the maximum number of lines to display.

|Class|Styles|
|---|---|
|`truncate`|`overflow: hidden;`<br>`text-overflow: ellipsis;`<br>`white-space: nowrap;`|

* [Truncating text](https://tailwindcss.com/docs/text-overflow#truncating-text) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Truncate Example</h2>
      <p class="truncate text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->
