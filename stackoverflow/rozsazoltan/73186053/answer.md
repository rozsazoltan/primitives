# Stack Overflow Question 73186053 — Answers

- Question ID: 73186053
- Question title: next js - the style of the tailwind class i get from API doesnt apply on my element
- Question URL: https://stackoverflow.com/questions/73186053/next-js-the-style-of-the-tailwind-class-i-get-from-api-doesnt-apply-on-my-elem
- Question author: Saman
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79838925
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/73186053/next-js-the-style-of-the-tailwind-class-i-get-from-api-doesnt-apply-on-my-elem/79838925#79838925
- Question author: Saman

### Answer Markdown

### TailwindCSS v4

Starting from TailwindCSS v4, what [Wongjn wrote in their answer](https://stackoverflow.com/a/73187258/15167500) is still valid: only ship CSS variables to the client. However, v4 does not do this automatically. To import all _default colors_, you need to use a static flag during import.
```diff
- @import "tailwindcss";
+ @import "tailwindcss" theme(static);
```

<!-- begin snippet: js hide: true console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function App() {
      const borderNumber = 4;
      const borderColorName = "emerald-500";
      const colorName = "emerald-950";

      return (
        <div
          class={`border-(length:--my-border-width) bg-(--color-amber-200) border-(color:--my-border-color) text-(--my-text-color)`}
          style={{
            "--my-border-width": `calc(var(--spacing) * ${borderNumber})`,
            "--my-border-color": `var(--color-${borderColorName})`,
            "--my-text-color": `var(--color-${colorName})`,
          }}
        >
          Hello World
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss" theme(static); /* instead of @import "tailwindcss"; */
    </style>

    <div id="root"></div>

<!-- end snippet -->

For shipping _custom colors_ statically, you must use `@theme static` instead of `@theme`. Colors declared inside `@theme` are only included in production if TailwindCSS detects at least one static usage in your source code. For example, with `--color-custom: #000;`, it will only be included in production with `@theme` if Tailwind sees at least one `bg-custom`, `text-custom`, etc.

<!-- begin snippet: js hide: true console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function App() {
      const borderNumber = 4;
      const borderColorName = "emerald-500";
      const colorName = "emerald-950";

      return (
        <div
          class={`border-(length:--my-border-width) bg-(--color-amber-200) border-(color:--my-border-color) text-(--my-text-color)`}
          style={{
            "--my-border-width": `calc(var(--spacing) * ${borderNumber})`,
            "--my-border-color": `var(--color-${borderColorName})`,
            "--my-text-color": `var(--color-${colorName})`,
          }}
        >
          Hello World
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    /*
      WARNING: This is an incorrect example, where I point out that without static,
      our custom colors will not be included in the generated CSS if they are never used statically.
      
      Check the next code snippet for how `@theme static` works.
    */
    @theme {
      --spacing: 0.25rem;
      
      --color-emerald-400: oklch(0.765 0.177 163.223);
      --color-emerald-500: oklch(0.696 0.17 162.48);
      --color-emerald-950: oklch(0.262 0.051 172.552);
    }
    </style>

    <div id="root"></div>

<!-- end snippet -->

While with `@theme static`, it is always shipped.

```diff
- @theme {
+ @theme static {
    --color-custom: #000;
  }
```

```html
<div
  className="bg-(--current-color)"
  style={{
    "--current-color": `var(--color-${currentColor})`,
  }}
>
  ...
</div>
```

```js
const currentColor = "custom";
```

<!-- begin snippet: js hide: true console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    function App() {
      const borderNumber = 4;
      const borderColorName = "emerald-500";
      const colorName = "emerald-950";

      return (
        <div
          class={`border-(length:--my-border-width) bg-(--color-amber-200) border-(color:--my-border-color) text-(--my-text-color)`}
          style={{
            "--my-border-width": `calc(var(--spacing) * ${borderNumber})`,
            "--my-border-color": `var(--color-${borderColorName})`,
            "--my-text-color": `var(--color-${colorName})`,
          }}
        >
          Hello World
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme static {
      --spacing: 0.25rem;
      
      --color-emerald-400: oklch(0.765 0.177 163.223);
      --color-emerald-500: oklch(0.696 0.17 162.48);
      --color-emerald-950: oklch(0.262 0.051 172.552);
    }
    </style>

    <div id="root"></div>

<!-- end snippet -->

References:
* [How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?](https://stackoverflow.com/q/79769249/15167500)
* [How to build dynamically class names with Tailwind CSS](https://stackoverflow.com/a/79745137/15167500)
* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names)
* [Exclude a class being tree-shaken by Tailwind](https://stackoverflow.com/a/79745895/15167500)
