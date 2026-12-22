# Stack Overflow Question 79596573 — Answers

- Question ID: 79596573
- Question title: I want to add custom height to PieLineVerticalBold but nothing seems to work?
- Question URL: https://stackoverflow.com/questions/79596573/i-want-to-add-custom-height-to-pielineverticalbold-but-nothing-seems-to-work
- Question author: Parvez Mussarf
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79596607
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79596573/i-want-to-add-custom-height-to-pielineverticalbold-but-nothing-seems-to-work/79596607#79596607
- Question author: Parvez Mussarf

### Answer Markdown

React components by default do not interpret any attributes, including `className`, unless it is declared in the component as a valid prop and added to the appropriate place. If you declare a `className` prop and add it to the `className` of the component's main div, it will forward the request from the outside.


<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState } = React;

    function PieLineVerticalBold({ className }) {
      return (
        <div className={`w-[50px] bg-blue-500 mx-auto my-10 ${className}`}>
          <h2 className="text-white text-center">PieLineVerticalBold</h2>
        </div>
      );
    }

    function App() {
      return (
        <PieLineVerticalBold className="h-[500px]" />
      )
    }

    ReactDOM.render(App(), document.getElementById('root'));

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->

Or simply add the `h-[500px]` class directly inside the component:

<!-- begin snippet: js hide: false console: false babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState } = React;

    function PieLineVerticalBold() {
      return (
        <div className="h-[500px] w-[50px] bg-blue-500 mx-auto my-10">
          <h2 className="text-white text-center">PieLineVerticalBold</h2>
        </div>
      );
    }

    function App() {
      return (
        <PieLineVerticalBold />
      )
    }

    ReactDOM.render(App(), document.getElementById('root'));

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id="root"></div>

<!-- end snippet -->
