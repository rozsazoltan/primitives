# Stack Overflow Question 76582083 — Answers

- Question ID: 76582083
- Question title: Vue.js iterate complex object by data key
- Question URL: https://stackoverflow.com/questions/76582083/vue-js-iterate-complex-object-by-data-key
- Question author: user2239318
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76582749
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76582083/vue-js-iterate-complex-object-by-data-key/76582749#76582749
- Question author: user2239318

### Answer Markdown

### Solution # 1

Can call prop of object by name.

```js
value.text

// or

value["text"]
```

Can call property of object by dynamically variable.

```js
const name = "text"
value[name]
```

### Solution # 2

Can use for loop.

```html
<span v-for="propValue of value">{{ propValue }}</span>
````

### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const app = createApp({
      setup() {
        const article = reactive({
          code: 'code',
          specs: {
            type: { text: 'description type', value:'mytype'} ,
            prop1: { text: 'description prop1', value: 'myprop1' },        
            prop2: { text: 'description prop1', value: 'myprop1' },                
          },
          dimensions: { base: 10, height: 20}
        })

        return { article }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <h2>Your code</h2>
      <ul>
        <li v-for="(value, propertyName, index) in article.specs">
          {{ propertyName }}:  {{ value }} ({{ index }})
        </li>
      </ul>
      
      <h2>Solution # 1</h2>
      <ul>
        <li v-for="(value, propertyName, index) in article.specs">
          <div style="display: flex; gap: 8px;">
            <span>{{ propertyName }}:</span>
            
            <!-- can use object.name or object[name] formats -->
            <!-- can add dynamically name if use object[name] format -->
            <span>{{ value.text }}</span> <!-- or value["text"] -->
            <span>{{ value["value"] }}</span> <!-- or value.value -->
            
            <span>{{ index }}</span>
        </li>
      </ul>
      
      <h2>Solution # 2</h2>
      <ul>
        <li v-for="(value, propertyName, index) in article.specs">
          <div style="display: flex; gap: 8px;">
            <span>{{ propertyName }}:</span>

            <!-- can use for loop -->
            <span v-for="propValue of value">{{ propValue }}</span>

            <span>{{ index }}</span>
          </div>
        </li>
      </ul>
    </div>

<!-- end snippet -->
