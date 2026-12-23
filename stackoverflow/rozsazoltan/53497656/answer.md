# Stack Overflow Question 53497656 — Answers

- Question ID: 53497656
- Question title: Tailwind: text-overflow: ellipsis?
- Question URL: https://stackoverflow.com/questions/53497656/tailwind-text-overflow-ellipsis
- Question author: Ced
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79548945
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/53497656/tailwind-text-overflow-ellipsis/79548945#79548945
- Question author: Ced

### Answer Markdown

_Although there are many correct solutions, not many address the introduction of new features and referencing documentation for the minimum version designation._

## TL;DR

* `line-clamp-{number}` (can use native from v3.3; can use from v2 with official plugin)
* `truncate` (alias for `line-clamp-1`) (can use from v2)
* `text-ellipsis` and `text-clip` (can use from v3; can use in v2 with different class-name)
* `break-words` and `break-all` (can use from v2)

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

It's possible that `truncate` might work for your goals. The difference between `line-clamp` and `truncate` is that **`truncate` always cuts off the result to 1 line**, whereas with `line-clamp`, you can specify the maximum number of lines to display.

|Class|Styles|
|---|---|
|`truncate`|`overflow: hidden;`<br>`text-overflow: ellipsis;`<br>`white-space: nowrap;`|

* [Truncating text](https://tailwindcss.com/docs/text-overflow#truncating-text) - TailwindCSS v4 Docs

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

<hr><br>

## `text-ellipsis` and `text-clip`

**Note**: Until v2 can found as `overflow-ellipsis` and `overflow-clip`. From v3 renamed to `text-ellipsis` and `text-clip`.

### TailwindCSS v3, v4 or higher

Similar to `truncate`, but instead of applying to the entire paragraph, it only affects lines that would be too long and cannot be wrapped properly (e.g., containing an overly long word).

It is usually used together with `overflow-hidden`, as the `text-overflow` CSS property only takes effect when overflow is disabled.

`text-clip` works the same way as `text-ellipsis`. The difference between the two is that `text-clip` simply cuts off the overflowing part, while `text-ellipsis` elegantly adds a `...` at the end of the long word.

|Class|Styles|
|---|---|
|`text-ellipsis`|`text-overflow: ellipsis;`|
|`text-clip`|`text-overflow: clip;`|

* [text-overflow: Adding an ellipsis](https://tailwindcss.com/docs/text-overflow#adding-an-ellipsis) - TailwindCSS v4 Docs
* [Text Overflow: Ellipsis](https://v3.tailwindcss.com/docs/text-overflow#ellipsis) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Text Ellipsis Example</h2>
      <p class="overflow-hidden text-ellipsis text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua <span class="font-medium">pneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosis</span>. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

* [text-overflow: Clipping text](https://tailwindcss.com/docs/text-overflow#clipping-text) - TailwindCSS v4 Docs
* [Text Overflow: Clip](https://v3.tailwindcss.com/docs/text-overflow#clip) - TailwindCSS v3 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Text Clip Example</h2>
      <p class="overflow-hidden text-clip text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua <span class="font-medium">pneumonoultramicroscopicsilicovolcanoconiosispneumonoularamicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosis</span>. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

**Note**: _Obviously, it doesn't make sense to use it with truncate, as `truncate` shortens the entire text to a single line and handles overflow by default._

**Note**: _Although it would make sense to combine it with `line-clamp`, this is impossible due to the basic syntax of CSS. Instead, consider the `break-words` suggestion as an alternative._

<hr><br>

## `line-clamp-{2 or higher}` with `break-{words or all}`

### TailwindCSS v2, v3, v4 or higher

If a paragraph contains overly long words and you use `line-clamp` to limit the maximum number of displayed lines, it may cut off the ends of long words. To avoid this, you can break long words using the `break-words` or `break-all` classes.

`break-all` does not move the word to a new line; instead, it starts breaking it wherever necessary. In contrast, `break-words` ensures that the beginning of words is not broken.

* [Typography: word-break](https://tailwindcss.com/docs/word-break) - TailwindCSS v4 Docs
* [Typography: Word Break](https://v3.tailwindcss.com/docs/word-break) - TailwindCSS v3 Docs
* [Word Break](https://v2.tailwindcss.com/docs/word-break) - TailwindCSS v2 Docs

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Break Words Example</h2>
      <p class="line-clamp-4 break-words text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua pneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosis. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Break All Example</h2>
      <p class="line-clamp-4 break-all text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua pneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosis. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold mb-4">Without Break Example</h2>
      <p class="line-clamp-4 text-gray-700">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua pneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosispneumonoultramicroscopicsilicovolcanoconiosis. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->
