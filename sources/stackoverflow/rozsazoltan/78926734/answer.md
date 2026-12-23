# Stack Overflow Question 78926734 — Answers

- Question ID: 78926734
- Question title: Tailwind CSS Problem with white-space not being applied
- Question URL: https://stackoverflow.com/questions/78926734/tailwind-css-problem-with-white-space-not-being-applied
- Question author: Hees
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78926885
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78926734/tailwind-css-problem-with-white-space-not-being-applied/78926885#78926885
- Question author: Hees

### Answer Markdown

### Solution with React syntax

I think the syntax that might have confused you is related to React. In React's syntax, we avoid using the default `class` attribute. Instead, a `className` attribute was introduced, which works as you described in your question.

I would also like to note that in _Babel_, text in `<pre>` tags is passed with `\n` for line breaks, as shown in the example.

* [`className` global attribute in React DOM](https://legacy.reactjs.org/docs/dom-elements.html#classname) - React Docs
* [When did React start supporting `class` attribute in JSX](https://stackoverflow.com/a/53155953/15167500) - StackOverflow answer
* [How to automatically do line break in `<pre>` tag?](https://stackoverflow.com/a/64699153/15167500) - StackOverflow answer

<!-- begin snippet: js hide: false console: false babel: true -->

<!-- language: lang-js -->

    // App component
    function App() {
      return (
        <div>
          {/* Successfully with "className" attribute */}
          <p className="whitespace-pre-line">
            {'Hello\nhi\ngood'}
          </p>
          {/* or */}
          <p className="whitespace-pre-line">
            Hello{'\n'}
            hi{'\n'}
            good{'\n'}
          </p>

          {/* Successfully with "class" attribute. However, the class attribute is not part of the JSX syntax, and its use is not recommended. */}
          <p class="whitespace-pre-line">
            {'Hello\nhi\ngood'}
          </p>
        </div>
      );
    }

    // Render the application to the DOM
    ReactDOM.render(<App />, document.getElementById("root"));

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>

    <div id="root"></div>

<!-- end snippet -->

### Solution with native HTML

_I added the React tag to the question, so I will also leave the HTML-based answer here._

In native HTML, there is no `className` attribute. The default attribute for assigning CSS classes to an element is called `class`.

* [`class` global attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/class) - MDN Docs

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <!-- Don't work with "className" attribute -->
    <p className="whitespace-pre-line">
      Hello
      hi
      good
    </p>

    <!-- Successfully with "class" attribute -->
    <p class="whitespace-pre-line">
      Hello
      hi
      good
    </p>

<!-- end snippet -->
