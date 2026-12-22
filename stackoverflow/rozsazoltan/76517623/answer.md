# Stack Overflow Question 76517623 — Answers

- Question ID: 76517623
- Question title: Vue.js 3 - instance without a component?
- Question URL: https://stackoverflow.com/questions/76517623/vue-js-3-instance-without-a-component
- Question author: boreg
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76517700
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76517623/vue-js-3-instance-without-a-component/76517700#76517700
- Question author: boreg

### Answer Markdown

## Use CDN

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const msg = ref("hello world")
        
        return { msg }
      },
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
       <div>{{ msg }}</div>
       <input v-model="msg" />
    </div>

<!-- end snippet -->

### Use CDN (with template)

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const msg = ref("hello world")

        return { msg }
      },
      template: `
        <div>{{ msg }}</div>
        <input v-model="msg" />
      `
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app"></div>

<!-- end snippet -->

## Use CLI

#### Steps
###### 1. Install packages by npm
###### 2. Create your app
###### 3. Make "production" code (skip if it's need same project)
###### 4. Use your vue app (implement another project or use in same project)

<br>

#### Example

```js
import { createApp, ref } from 'vue'

const app = createApp({
  setup() {
    const msg = ref("hello world")

    return { msg }
  },
  template: `
    <div>{{ msg }}</div>
    <input v-model="msg" />
  `
}).mount('#app')
```

```html
<div id="app"></div>
```

## More information

[In-DOM Root Component Template](https://vuejs.org/guide/essentials/application.html#mounting-the-app) - Vue.js Docs

[Multiple application instances](https://vuejs.org/guide/essentials/application.html#multiple-application-instances) - Vue.js Docs
