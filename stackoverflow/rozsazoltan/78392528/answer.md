# Stack Overflow Question 78392528 — Answers

- Question ID: 78392528
- Question title: React app in Vue using webpack5 Module federation
- Question URL: https://stackoverflow.com/questions/78392528/react-app-in-vue-using-webpack5-module-federation
- Question author: Magento 2
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78441755
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78392528/react-app-in-vue-using-webpack5-module-federation/78441755#78441755
- Question author: Magento 2

### Answer Markdown

### Summary

Using React, I've crafted two example components named Counter and Input. I've also developed a function that creates a new Vue component and injects the provided React component into that Vue component.

It's crucial that each initialization has a unique ID for the div where we insert the React component. Additionally, it's important not to insert the React element into a div affected by reactive Vue parameters. This is why I had to insert a child div and reference it when invoking ReactDOM.

```js
function getComponentFromReact(ReactComponent) {
  return {
    template: `
      <div :id="reactComponentId">
        <div></div>
      </div>
    `,
    setup(props, { attrs }) {
      // Generate New Id for every created vue element
      const reactComponentId = `react-component-${reactComponentCount++}`;

      onMounted(() => {
        ReactDOM.render(
          // In Vue, all attributes (props and emits) can be queried in the 'attrs' object, and this can be passed directly to the React component
          <ReactComponent {...attrs} />,
          document.getElementById(reactComponentId).firstChild
        );
      });

      onBeforeUnmount(() => {
        ReactDOM.unmountComponentAtNode(document.getElementById(reactComponentId).firstChild);
      });

      return {
        reactComponentId,
      };
    },
  };
}
```

```
<template>
  <div>
    <name-of-component-from-react
      attributeName="value"
      anotherAttributeName="value"
    ></name-of-component-from-react>
  </div>
</template>

<script>
import { getComponentFromReact } from './path/to/your/function'

function YourReactComponent () {
  // ...
}

export default {
  components: {
    'name-of-component-from-react': getComponentFromReact(YourReactComponent),
  },
}
</script>
```

So, the essence of my example lies in the `getComponentFromReact()` function. And its usage is within the application's components object.

### Example

<!-- begin snippet: js hide: false console: true babel: true -->

<!-- language: lang-js -->

    const { createApp, ref, watch, onMounted, onBeforeUnmount } = Vue;
    const { useState, useEffect } = React;

    /**
     * Create New Vue Component
     * - use ReactDOM and React component
     */
    let reactComponentCount = 0;
    function getComponentFromReact(ReactComponent) {
      return {
        template: `
          <div :id="reactComponentId">
            <div></div>
          </div>
        `,
        setup(props, { attrs }) {
          // Generate New Id for every created vue element
          const reactComponentId = `react-component-${reactComponentCount++}`;

          onMounted(() => {
            ReactDOM.render(
              // In Vue, all attributes (props and emits) can be queried in the 'attrs' object, and this can be passed directly to the React component
              <ReactComponent {...attrs} />,
              document.getElementById(reactComponentId).firstChild
            );
          });

          onBeforeUnmount(() => {
            ReactDOM.unmountComponentAtNode(document.getElementById(reactComponentId).firstChild);
          });

          return {
            reactComponentId,
          };
        },
      };
    }

    /**
     * React Components
     */

    function Counter({ start = 0, onChanged }) {
      const [count, setCount] = useState(start);
      
      const handleIncrement = () => {
        const newNumber = count + 1
        setCount(newNumber);
        if (onChanged) {
          onChanged(newNumber); // call @changed emit
        }
      };
      
      useEffect(() => {
        return () => {
          console.log("Counter Destroyed");
        };
      }, []);
     
      return (
        <div>
          {count}
          <button onClick={handleIncrement}>+1 count</button>
        </div>
      );
    }

    function Input({ text, onHasNumber }) {
      const [value, setValue] = useState(text);

      const handleChange = (event) => {
        const newText = event.target.value
        setValue(newText);
        if (onHasNumber) {
          const hasNumber = /[0-9]/.test(newText);
          onHasNumber(hasNumber); // call @has-number emit
        }
      }
      
      useEffect(() => {
        return () => {
          console.log("Input Destroyed");
        };
      }, []);
     
      return (
        <div>
          {value}
          <input value={value} onChange={handleChange} />
        </div>
      );
    } 

    /**
     * Vue Application
     */
     
    const app = createApp({
      components: {
        "counter-from-react": getComponentFromReact(Counter),
        "input-from-react": getComponentFromReact(Input),
      },
      setup() {
        const mounted = ref(true);
        
        watch(mounted, () => console.clear()); // only need to clear the console for testing
        
        return {
          mounted,
        }
      },
    }).mount('#app');

<!-- language: lang-css -->

    #app > * {
      margin: 10px 0;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/react/umd/react.production.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/react-dom/umd/react-dom.production.min.js"></script>

    <div id="app">
      <div>
        <label>Mounted:</label>
        <input type="checkbox" v-model="mounted" />
      </div>

      <div v-if="mounted">
        - First Counter
        <counter-from-react :start="22" @changed="(newNumber) => console.log('1. counter', newNumber)"></counter-from-react>
      </div>
      
      <div v-if="mounted">
        - Second Counter
        <counter-from-react :start="33" @changed="(newNumber) => console.log('2. counter', newNumber)"></counter-from-react>
      </div>
      
      <div v-if="mounted">
        - First Input
        <input-from-react text="first 1." @has-number="(has) => console.log('1. input', has)"></input-from-react>
      </div>
      
      <div v-if="mounted">
        - Second Input
        <input-from-react text="second 2." @has-number="(has) => console.log('2. input', has)"></input-from-react>
      </div>
    </div>

<!-- end snippet -->

### Create React Component

So, it's important to note that even though you import React components into Vue components, React elements can only be rendered by ReactDOM, as it possesses the necessary rendering logic. ReactDOM is capable of injecting the result into a native div, and by declaring this div as a Vue component, you can pass it to any Vue element as a "component".

### Destroy React Component

Upon destruction of the Vue component, it's essential to ensure that the React component is also properly notified of the event. It's advisable to destroy the React component before our Vue component is destroyed. Therefore, within the `onBeforeUnmount()` hook, I invoke the destruction of the respective React component (which will be confirmed by a console.log message).

Following this, the Vue component is automatically destroyed. I've illustrated this with an example using v-if, which can be managed by a boolean reactive variable.

If `v-if` is true, the Vue element mounts and creates the React element. If `v-if` becomes false, not only does the component disappear, but it's also entirely destroyed.
