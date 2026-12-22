# Stack Overflow Question 79480164 — Answers

- Question ID: 79480164
- Question title: Hover state not working in my React app with TailwindCSS v4
- Question URL: https://stackoverflow.com/questions/79480164/hover-state-not-working-in-my-react-app-with-tailwindcss-v4
- Question author: Abdu Seid
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79480710
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79480164/hover-state-not-working-in-my-react-app-with-tailwindcss-v4/79480710#79480710
- Question author: Abdu Seid

### Answer Markdown

**TLDR**: The error cannot be reproduced; it's likely that a style or external plugin you're using is overriding the button hover styling.

Since you specifically pointed out that the hover state isn't working, I assume that everything else is functioning correctly, meaning you've properly configured v4.

Starting from TailwindCSS v4, TailwindCSS classes have become weaker when nested within `@layer base` and `@layer components`. As a result, any directly implemented CSS rules can be stronger, meaning a `button:hover { color: blue; }` style can simply override the `hover:text-green-500` class from TailwindCSS.

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function App() {
      return (
        <div className="App">
          <h1 className="text-3xl font-bold underline">React App</h1>
          <button className="p-8 m-8 bg-amber-300 text-amber-50 hover:text-amber-950 hover:bg-black">
            Add
          </button>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);


<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss"></style>

    <div id="root"></div>

<!-- end snippet -->

However, if I add an external, stronger rule like this, then your issue can be triggered. The solution is to review your source code (for example, [F12 dev-tools can help you](https://i.sstatic.net/odIYkcA4.png) check which rules are being applied to the button and where they are being loaded from in your project).

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function App() {
      return (
        <div className="App">
          <h1 className="text-3xl font-bold underline">React App</h1>
          <button className="p-8 m-8 bg-amber-300 text-amber-50 hover:text-amber-950 hover:bg-black">
            Add
          </button>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-css -->

    button:hover {
      background-color: unset;
      color: unset;
    }

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->

Alternatively, you can use `!important` classes, though I would recommend looking for the source of the issue instead.

```none
hover:text-amber-950! hover:bg-black!
```

* [Using the important modifier](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-important-modifier)

<!-- begin snippet: js hide: true console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState, useEffect } = React;

    function App() {
      return (
        <div className="App">
          <h1 className="text-3xl font-bold underline">React App</h1>
          <button className="p-8 m-8 bg-amber-300 text-amber-50 hover:text-amber-950! hover:bg-black!">
            Add
          </button>
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-css -->

    button:hover {
      background-color: unset;
      color: unset;
    }

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->
