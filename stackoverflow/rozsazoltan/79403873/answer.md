# Stack Overflow Question 79403873 — Answers

- Question ID: 79403873
- Question title: How can recreate a React useState in Vue?
- Question URL: https://stackoverflow.com/questions/79403873/how-can-recreate-a-react-usestate-in-vue
- Question author: youssefrag
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79403907
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79403873/how-can-recreate-a-react-usestate-in-vue/79403907#79403907
- Question author: youssefrag

### Answer Markdown

Although I wrote an answer based on the typo in the question, I will specifically answer the question now.

* [How to work Vue Reactivity?](https://stackoverflow.com/a/79403889/15167500) - StackOverflow

If we have understood Vue reactivity and still want to accomplish something interesting like this, let's continue.

The React `useState` hook returns two values: the `readonly` current state and a function to update the reactive stored variable.

```js
const [state, setState] = useState(initialValue);
```

In Vue, we can create a function called `useState`, where we initialize a ref, return it as `readonly`, and define a `setState` function to modify the stored ref value.

```js
import { ref, readonly } from 'vue';

function useState(initialValue) {
  const state = ref(initialValue);

  const setState = (newValue) => {
    if (typeof newValue === "function") {
      state.value = newValue(state.value);
    } else {
      state.value = newValue;
    }
  };

  return [readonly(state), setState];
}
```

This `useState` function provides a similar experience in Vue, allowing you to use it in the same way.

```js
import { useState } from './useState.js';

const [count, setCount] = useState(0);

const increment = () => setCount((prev) => prev + 1);
```

Live Vue CDN Example

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref, readonly } = Vue;

    // Custom useState function
    function useState(initialValue) {
      const state = ref(initialValue);

      const setState = (newValue) => {
        if (typeof newValue === "function") {
          state.value = newValue(state.value);
        } else {
          state.value = newValue;
        }
      };

      return [readonly(state), setState];
    }

    // Vue app setup
    const app = createApp({
      setup() {
        const [openStatus, setOpenStatus] = useState(false);
        const [count, setCount] = useState(0);

        const toggleOpenStatus = () => setOpenStatus((status) => ! status)
        const increment = () => setCount(prev => prev + 1);

        return { openStatus, toggleOpenStatus, count, increment };
      },
      template: `
        <div>
          <button v-if="! openStatus" @click="toggleOpenStatus">Open</button>
          <div v-else>
            <p>Count: {{ count }}</p>
            <button @click="increment">Increment</button>
            <button @click="toggleOpenStatus">Close</button>
          </div>
        </div>
      `,
    });

    app.mount("#app");

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>

    <div id="app"></div>

<!-- end snippet -->

Here is a React example as well.

<!-- begin snippet: js hide: true console: true babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState } = React;

    function App() {
      const [openStatus, setOpenStatus] = useState(false);
      const [count, setCount] = useState(0);

      const toggleOpenStatus = () => setOpenStatus(prevStatus => ! prevStatus);
      const increment = () => setCount(prev => prev + 1);

      return (
        <div>
          {! openStatus ? (
            <button onClick={toggleOpenStatus}>Open</button>
          ) : (
            <div>
              <p>Count: {count}</p>
              <button onClick={increment}>Increment</button>
              <button onClick={toggleOpenStatus}>Close</button>
            </div>
          )}
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <div id="root"></div>

<!-- end snippet -->

## Answer 2 of 2

- Answer ID: 79403889
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79403873/how-can-recreate-a-react-usestate-in-vue/79403889#79403889
- Question author: youssefrag

### Answer Markdown

### React

Live example with React CDN

<!-- begin snippet: js hide: true console: true babel: true babelPresetReact: true babelPresetTS: false -->

<!-- language: lang-js -->

    const { useState } = React;

    function App() {
      const [searchBarOpen, setSearchBarOpen] = useState(false);

      return (
        <div>
          {!searchBarOpen ? (
            <button onClick={() => setSearchBarOpen(true)}>Open Search Bar</button>
          ) : (
            <div>
              <input />
              <button onClick={() => setSearchBarOpen(false)}>Close</button>
            </div>
          )}
        </div>
      );
    }

    ReactDOM.createRoot(document.getElementById("root")).render(<App />);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>

    <div id="root"></div>

<!-- end snippet -->

### Vue

In Vue, you can declare reactive objects using the `ref()` function. You can read or modify their data through the `.value` property.

* [Reactivity: `ref()` function](https://vuejs.org/api/reactivity-core.html#ref) - Vue 3 Docs
* [Reactivity: `reactive()` function](https://vuejs.org/api/reactivity-core.html#reactive) - Vue 3 Docs
* [`ref()` vs `reactive()` in Vue 3](https://stackoverflow.com/a/65262638/15167500) - StackOverflow
* [What is the difference between `ref()`, `toRef()` and `toRefs()`?](https://stackoverflow.com/a/66585822/15167500) - StackOverflow

**YourComponent.vue** (Composition API, Vue 3)
```html
<template>
  <div>
    <button v-if="!searchBarOpen" @click="toggleSearchBar">
      Open Search Bar
    </button>
    <div v-else>
      <input />
      <button @click="toggleSearchBar">Close</button>
    </div>
  </div>
</template>

<script setup>
const searchBarOpen = ref(false);

const toggleSearchBar = () => {
  searchBarOpen.value = ! searchBarOpen.value;
};
</script>
```

Live example with Vue CDN

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue;

    createApp({
      setup() {
        const searchBarOpen = ref(false);

        const toggleSearchBar = () => {
          searchBarOpen.value = ! searchBarOpen.value;
        };

        return { searchBarOpen, toggleSearchBar };
      },
      template: `
        <div>
          <button v-if="!searchBarOpen" @click="toggleSearchBar">
            Open Search Bar
          </button>
          <div v-else>
            <input />
            <button @click="toggleSearchBar">Close</button>
          </div>
        </div>
      `
    }).mount("#app");

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"></script>

    <div id="app"></div>

<!-- end snippet -->
