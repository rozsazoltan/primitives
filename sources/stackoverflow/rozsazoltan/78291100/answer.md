# Stack Overflow Question 78291100 — Answers

- Question ID: 78291100
- Question title: How to get the object of the currently selected option in a dropdown list when using Vue.js 3?
- Question URL: https://stackoverflow.com/questions/78291100/how-to-get-the-object-of-the-currently-selected-option-in-a-dropdown-list-when-u
- Question author: mrjayviper
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78291305
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78291100/how-to-get-the-object-of-the-currently-selected-option-in-a-dropdown-list-when-u/78291305#78291305
- Question author: mrjayviper

### Answer Markdown

Assign IDs to your elements. Each `<option>` inside the `<select>` receives the ID as its value. This way, you will be able to extract it using `event.target.value` on the `@change` event. With the ID, you can perfectly find the object, which you can then modify/use.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const options = ref([
          { id: 1, name: "First" },
          { id: 2, name: "Second" },
        ])

        const handleSelectChange = (event) => {
          const selectedId = parseInt(event.target.value) // event.target.value will be string, but need number
          
          // and actually, it only took adding one extra line to reference the original object
          const selectedOption = options.value.find(option => option.id == selectedId);
          
          console.log(selectedOption)
        }
        
        return { options, handleSelectChange }
      }
    })
    app.mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <select @change="handleSelectChange">
        <option v-for="option in options" :key="option.id" :value="option.id">{{ option.name }}</option>
      </select>
    </div>

<!-- end snippet -->

### Why can't the `value` be an `option` object?

The solution is that JavaScript cannot extract objects and arrays from the DOM, and even the numbers will be returned as strings. Since we get the object as a string, it cannot be interpreted. Other workaround solutions could be applied, but at the end of the day, the best approach will always be passing an identifier, based on which the original object can be precisely retrieved and manipulated.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // THIS IS A BAD EXAMPLE FOR QUICK REVIEW OF THE ANSWER TO THE QUESTION

    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const options = ref([
          { id: 1, name: "First" },
          { id: 2, name: "Second" },
        ])

        const handleSelectChange = (event) => {      
          // this way, we would just bypass the object lookup, but we will see that it doesn't work
          const selectedOption = event.target.value
          
          console.log(selectedOption)
        }
        
        return { options, handleSelectChange }
      }
    })
    app.mount('#app')

<!-- language: lang-html -->

    THIS IS A BAD EXAMPLE FOR QUICK REVIEW OF THE ANSWER TO THE QUESTION

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <select @change="handleSelectChange">
        <option v-for="option in options" :key="option.id" :value="option">{{ option.name }}</option>
      </select>
    </div>

<!-- end snippet -->
