# Stack Overflow Question 76539750 — Answers

- Question ID: 76539750
- Question title: Custom HTML elements in intro.js
- Question URL: https://stackoverflow.com/questions/76539750/custom-html-elements-in-intro-js
- Question author: Ravindu Yasith
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76539811
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76539750/custom-html-elements-in-intro-js/76539811#76539811
- Question author: Ravindu Yasith

### Answer Markdown

### Example

[How to insert HTML code to toolip](https://introjs.com/docs/examples/customizing/html-tooltip) - Intro.js Docs

<!-- begin snippet: js hide: false console: true babel: true -->

<!-- language: lang-js -->

    // Import the React and ReactDOM modules
    const { useState, useEffect } = React;

    // App component
    function App() {
      useEffect(() => {
        // Create Intro.js on component load
        const intro = introJs();
        
        // Define the steps of the introduction
        intro.setOptions({
          steps: [
            {
              intro: "<h2 style='color: red;'>Welcome to the demo application!</h2>",
            },
            {
              element: "#step1",
              intro: "<p style='font-size: 20px;'>This step is an example of an HTML element</p>",
            },
            {
              element: "#step2",
              intro: "<p style='background-color: yellow;'>And this is another HTML element</p>",
            },
          ],
        });
        
        // Start the introduction
        intro.start();
      }, []);

      return (
        <div>
          <h1>React Intro.js Demo</h1>
          <p id="step1">This is an example HTML element.</p>
          <p id="step2">And this is another example HTML element.</p>
        </div>
      );
    }

    // Render the application to the DOM
    ReactDOM.render(<App />, document.getElementById("root"));

<!-- language: lang-html -->

    <link
      href="https://cdn.jsdelivr.net/npm/intro.js/introjs.min.css"
      rel="stylesheet"
    />

    <div id="root"></div>

    <script src="https://cdn.jsdelivr.net/npm/react/umd/react.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/react-dom/umd/react-dom.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/intro.js/intro.min.js"></script>

<!-- end snippet -->
