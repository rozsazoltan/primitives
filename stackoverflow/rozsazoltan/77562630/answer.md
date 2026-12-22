# Stack Overflow Question 77562630 — Answers

- Question ID: 77562630
- Question title: Can't resize a div at the click of button in Vue.js 3
- Question URL: https://stackoverflow.com/questions/77562630/cant-resize-a-div-at-the-click-of-button-in-vue-js-3
- Question author: user22190533
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77562732
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77562630/cant-resize-a-div-at-the-click-of-button-in-vue-js-3/77562732#77562732
- Question author: user22190533

### Answer Markdown

Since you want to perform the operation on button press, in my examples, there is always a variable to capture the current state and a variable for the input field. Of course, it could also be made dynamic so that resizing occurs simply when the input field changes without the need for a button press.

In Vue 3, I recommend abandoning the use of the Options API that was popular in Vue 2 and instead follow the guidelines of the Composition API. It lends a much more dynamic coding style to Vue.

### Solution # 1: Resizing using the REF Element

I declared the container as a ref named `container`. Additionally, I created a `resize()` function that runs on button press. At that point, I pass the value of `currentValue` to the `style.width` and `style.height` attributes of the ref component.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const container = ref(null)
        const currentValue = ref(100)
        
        const resize = () => {
          container.value.style.width = `${currentValue.value}px`
          container.value.style.height = `${currentValue.value}px`
        }
        
        return { currentValue, container, resize }
      },
    }).mount('#app')

<!-- language: lang-css -->

    .container {
      width: 100px;
      height: 100px;
      background: #363635;
      color: #fff;
      margin: 20px 0;
      overflow: hidden;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div ref="container" class="container"></div>
      
      <input v-model="currentValue" type="number" min="1">
      <button @click="resize">Resize container to {{ currentValue }}px</button>
    </div>

<!-- end snippet -->

### Solution # 2: Resizing using the CSS attributes

I declared a variable called `nowValue`, in which I store the current pixel size of the container. I created a `resize()` function that runs on button press and copies the value of `currentValue` from the input into the `nowValue` variable. There are various ways to use `nowValue` in the CSS code; currently, I simply passed the values in a style HTML attribute. This way, when `nowValue` is updated, the DOM automatically takes on the new values.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const nowValue = ref(100)
        const currentValue = ref(100)
        
        const resize = () => {
          nowValue.value = currentValue.value
        }
        
        return { currentValue, nowValue, resize }
      },
    }).mount('#app')

<!-- language: lang-css -->

    .container {
      width: 100px;
      height: 100px;
      background: #363635;
      color: #fff;
      margin: 20px 0;
      overflow: hidden;
    }

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div class="container" :style="{ width: `${nowValue}px`, height: `${nowValue}px` }"></div>
      
      <input v-model="currentValue" type="number" min="1">
      <button @click="resize">Resize container to {{ currentValue }}px</button>
    </div>

<!-- end snippet -->
