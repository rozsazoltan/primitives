# Stack Overflow Question 79782347 — Answers

- Question ID: 79782347
- Question title: why hover:bg-${color}-500 as hover:bg-green-500
- Question URL: https://stackoverflow.com/questions/79782347/why-hoverbg-color-500-as-hoverbg-green-500
- Question author: Manas Kalamkar
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79782350
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79782347/why-hoverbg-color-500-as-hoverbg-green-500/79782350#79782350
- Question author: Manas Kalamkar

### Answer Markdown

Do not use class names that can only be resolved dynamically at runtime. TailwindCSS does not run at runtime - it analyzes the source files once and generates the CSS. For this, it must be able to clearly determine the class name without actually executing any code.
* [Don't construct class names dynamically](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names)

For example, `bg-green-500` is well-defined. Or even in the case of a CSS variable like `bg-(--my-color)`, it is also clear. Later, you can set the value of the `--my-color` CSS variable in the style attribute, as another answer explains in detail:
* [**How do you reference dynamic classes/utilities using a JS variable and pass them through in the class attribute inline in HTML?**](https://stackoverflow.com/a/79769250/15167500)

### CSS variables

In your case, instead of `hover:bg-${color}-500`, you need to use a CSS variable: `hover:bg-(--my-color)`. Then you should assign the value `--color-green-500` to the CSS variable.

<!-- begin snippet: js hide: false console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    const CardOfSkills = ({ name, color }) => {
      return (
        <div
          className={"bg-(--bg-color) border-2 px-6 py-4 rounded text-xl font-bold hover:bg-(--hover-bg-color)"}
          style={{
            "--bg-color": `var(--color-${color}-300)`,
            "--hover-bg-color": `var(--color-${color}-500)`,
          }}
        >
          {name}
        </div>
      );
    }

    function App() {
      return (
        <>
          <CardOfSkills color="green" name="Hello Green!" />
          <CardOfSkills color="orange" name="Hello Orange!" />
        </>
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

As explained in the [mentioned answer](https://stackoverflow.com/a/79769250/15167500), TailwindCSS only includes the default colors in the generated CSS if they are used at least once in the source code. For example, when using `--color-green-500`, `bg-green-500`, or `text-green-500`, the `--color-green-500` CSS variable will be available in the generated CSS.

To ensure access to all default colors regardless of usage, you can force them into the generated CSS using `theme(static)`.

### Alternative: enums

But if you already have well-structured predefined styles, providing an enum is not a bad idea either, and it can be maintained more consistently than CSS variables.

<!-- begin snippet: js hide: false console: true babel: true babelPresetReact: true babelPresetTS: true -->

<!-- language: lang-js -->

    const CardOfSkills = ({ name, color }) => {
      const styles = {
        green: "bg-green-300 hover:bg-green-600",
        orange: "bg-amber-400 hover:bg-orange-700",
      };
      
      return (
        <div
          className={`border-2 px-6 py-4 rounded text-xl font-bold ${styles[color]}`}
        >
          {name}
        </div>
      );
    }

    function App() {
      return (
        <>
          <CardOfSkills color="green" name="Hello Green!" />
          <CardOfSkills color="orange" name="Hello Orange!" />
        </>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root')).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss"; /* Since the class names are referenced statically, there is no need to put every variable into the generated CSS with `theme(static)` */
    </style>

    <div id="root"></div>

<!-- end snippet -->
