# Stack Overflow Question 76491144 — Answers

- Question ID: 76491144
- Question title: Input clientWidth and scrollWidth are always equal
- Question URL: https://stackoverflow.com/questions/76491144/input-clientwidth-and-scrollwidth-are-always-equal
- Question author: baitendbidz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76504693
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76491144/input-clientwidth-and-scrollwidth-are-always-equal/76504693#76504693
- Question author: baitendbidz

### Answer Markdown

### 1.) `watch()` variable, use `nextTick()`

The `scrollWidth` changes as a result of DOM manipulation. If you console.log the current `scrollWidth` of the input field, it will indeed change correctly in your code. However, the issue here is that these DOM data are not automatically updated in the Vue reactivity system.

To retrieve the updated values, you can use `nextTick()`. However, it's important to await the value of `nextTick()` to ensure that the DOM manipulation is completed. Therefore, you should call it within an async function. Using `computed()` is typically not suitable for this purpose. Instead, it would be better to check if the `scrollWidth` has changed only when the value of interest changes.

To achieve this, you can use the `watch()` function. You specify which variable's changes to observe and which function to execute when a change is detected. In our case, we will monitor the `currentValue` variable and execute an async function. So when the `currentValue` changes, the async function is executed, waits for the update using `nextTick()`, and then checks the difference between the new `clientWidth` and `scrollWidth`. The true/false value is then stored in a separate variable that can be referenced in your code.

```html
<script setup lang="ts">
  import { ref, watch, nextTick } from "vue";

  const currentValue = ref("");
  const textFieldComponent = ref<VTextField>();

  // store boolean for disabled checking
  const isTextFieldCuttingOffContent = ref(false);

  // checks if the current scrollWidth of the input field is wider than the clientWidth
  const checkTextOverflow = async () => {
    await nextTick();

    const inputWidth = textFieldComponent.value.clientWidth;
    const textWidth = textFieldComponent.value.scrollWidth;

    isTextFieldCuttingOffContent.value = textWidth > inputWidth;
  };

  // call checkTextOverflow() function when currentValue changed
  watch(currentValue, checkTextOverflow);
</script>

<template>
  <v-container style="width: 300px">
    <v-tooltip :text="currentValue" :disabled="!isTextFieldCuttingOffContent">
      <template v-slot:activator="{ props }">
        <div v-bind="props">
          <v-text-field
            id="here"
            ref="textFieldComponent"
            label="label goes here"
            v-model="currentValue"
          />
        </div>
      </template>
    </v-tooltip>
  </v-container>
</template>
```

##### Example

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, watch, nextTick } = Vue

    const app = createApp({
      setup() {
        const currentValue = ref('')
        const textFieldComponent = ref(null)

        // store boolean for disabled checking
        const isTextFieldCuttingOffContent = ref(false)

        // checks if the current scrollWidth of the input field is wider than the clientWidth
        const checkTextOverflow = async () => {
          await nextTick() // check DOM updates

          const inputWidth = textFieldComponent.value.clientWidth
          const textWidth = textFieldComponent.value.scrollWidth

          isTextFieldCuttingOffContent.value = textWidth > inputWidth
        }

        // call checkTextOverflow() function when currentValue changed
        watch(currentValue, checkTextOverflow)
        
        return { currentValue, textFieldComponent, isTextFieldCuttingOffContent }
      },
    }).mount('#app')

<!-- language: lang-css -->

    .container {
      width: 100px;
      resize: both;
      overflow: hidden;
    }
      
    input {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }

<!-- language: lang-html -->

    <!-- WithNextTick.vue -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div class="container">
        <input ref="textFieldComponent" v-model="currentValue">
      </div>
      <p v-if="isTextFieldCuttingOffContent">Warning: value overflow detected</p>
    </div>

<!-- end snippet -->

[![example # 1 - detect input.value overflow][1]][1]

<br>

#### Upgrade (2023-06-19 #1) (inspired by @tao's comment)

### 2.) `watch()` variable, use `Observer`

If you need to not only check the `scrollWidth` vs `clientWidth` during typing but also during any manipulation of the width, such as resizing or other changes, then feel free to implement the Observer solution mentioned by [@tao](https://stackoverflow.com/a/76507805/15167500)! However, it is important to note that my solution is still essential in this case because it primarily focuses on observing the `scrollWidth` changes during typing, which the Observer cannot directly track as it primarily monitors DOM manipulations and/or element resizing, which are not triggered when typing into the input field or modifying the variable with JavaScript.

**To understand how Observers work, please read [@tao's informative answer](https://stackoverflow.com/a/76507805/15167500).**

```js
import { ref, onMounted } from 'vue'

let resizeObserver = null
let mutationObserver = null

onMounted(() => {
  // declare ResizeObserver to textFieldComponent
  resizeObserver = new ResizeObserver(checkTextOverflow)
  resizeObserver.observe(textFieldComponent.value)

  // declare MutationObserver to textFieldComponent
  mutationObserver = new MutationObserver(checkTextOverflow)
  mutationObserver.observe(textFieldComponent.value, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true
  })
})
```

##### Example

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref, watch, onMounted } = Vue

    const app = createApp({
      setup() {
        let resizeObserver = null
        let mutationObserver = null

        const currentValue = ref('')
        const textFieldComponent = ref(null)

        // store boolean for disabled checking
        const isTextFieldCuttingOffContent = ref(false)

        // checks if the current scrollWidth of the input field is wider than the clientWidth
        const checkTextOverflow = () => { 
          const inputWidth = textFieldComponent.value?.clientWidth || 0
          const textWidth = textFieldComponent.value?.scrollWidth || 0

          isTextFieldCuttingOffContent.value = textWidth > inputWidth
        }

        // call checkTextOverflow() function when currentValue changed
        watch(currentValue, checkTextOverflow)

        // run function after dom loaded
        onMounted(() => {
          // declare ResizeObserver to textFieldComponent
          resizeObserver = new ResizeObserver(checkTextOverflow)
          resizeObserver.observe(textFieldComponent.value)

          // declare MutationObserver to textFieldComponent
          mutationObserver = new MutationObserver(checkTextOverflow)
          mutationObserver.observe(textFieldComponent.value, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true
          })
        })
        
        return { currentValue, textFieldComponent, isTextFieldCuttingOffContent }
      },
    }).mount('#app')

<!-- language: lang-css -->

    .container {
      width: 100px;
      resize: both;
      overflow: hidden;
    }
      
    input {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
    }

<!-- language: lang-html -->

    <!-- WithObserver.vue -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div class="container">
        <input ref="textFieldComponent" v-model="currentValue">
      </div>
      <p v-if="isTextFieldCuttingOffContent">Warning: value overflow detected</p>
    </div>

<!-- end snippet -->

[![example # 2 - detect input.value overflow with observer][2]][2]

<br>

### Summary

**Monitoring the variable is necessary and unavoidable in any case.** Additionally, with the feature mentioned by @tao, you can also consider unexpected events such as resizing the browser window to ensure that the tooltip display works as expected. It depends on the specific circumstances and requirements whether you need anything beyond monitoring the variable.

I have prepared a sample code snippet for demonstration purposes so that you can compare the codes and the results.

[Try solutions on Vue SFC Playground](https://play.vuejs.org/#eNrtVk2P2zYQ/SsDAcV6gbW1SW+u7bRI2lO3CxRB9+ILLVIrNjQpkCPb6Wb/ex9Fy5G0H0lQoAiQHAxIM3zDN19Pvst+qevZrlHZPFuEwuuaKShu6tXa6m3tPNON5uoPdeC3unhHpXdbWmezvG+N+HU2AFxvgvI75YeAztoBFnm6EpfhhdW2NoIV3ogWUu/aBzxWL1a/HgScKixyvHTml6sYlDoa8L3sfAPS+RjR8RgjTqwTYpEnEou8Ry27yFKe062oZ38HZ1G6u3h8fXSEdTan1hJtPyPXJqi8cB45z2GpmOswz/NCWuClMnrnZ1ZxbuttPjweg9yv7T0uHRf86YbdkVflBe0FF9UF2a4K96kXZ8Ce/RQLXjgbmIrGe2X5L2EaRcsInZydneNAcjPgv2ll5GuH6BYnj4dsY8x5DJPnFBhsaeOcUcJS6TxJHcTGKElFpYp32t528XR4e4rYMMNzXZavneWPkUthgupCt/hAuiSuVEeWkLgz5kZLNNMll7Z1w1TGwLiE9lqij1yBTws0GrgWcEo8Ro5krtHx0rg9rhfhvS1ock7LVeqg2AvNpxrC0VGiN9dX1NQSQxEiVaJjfpFGIrZ8pHizXazzbECng8bTn0T2Mk/XPlfQhDmGS6FXPYYYrHYQYk7CmIcVQb5lYwvWztK+UnY4LAWKe6vk2raTNun7Lh7GQkM/c91TJzEJy3X2sA7rjHbTrcPawN2/c50NlhZPNU7qGOW5GgF2I7yFbU6pXK6bB6lYFazkIo/bNVABvAZ+bxQm0dVKwoJb08hg8ria04vLy/qA8hJtxWF6NP54udu3Nq+C/kfNsTNctYbu0jlVWkplYcTiQ0DALJZjFPqHFlQpfVtxz7BxhykCt8lsnMcKTGFKsVD9yDhJ2FiNP1dNnL1yDeomB3IS62FU7FnM6qSiS4oikVzbhkWcowfO53Xo25ShowCh+V8kK6/6ukIfPtDll4nLq766nPD/XWT+T41pb/IN2t8FFSWjBRKzapyQMdZpiCc9pQdMqsIITNCfwzFm90jFPi5xf6LVfgSePMZxjJy59DB5qjFtXgOKV+N1epLkY4sHmuMATxAdoz9J9aL751NU2sjfdYA8sYc9WUOzYa8gfD0beuwFdNa/ESwGHsHs9abBJzaZ279D4BV/3z8mX8nH5P5fs/tj/Q==)


  [1]: https://i.sstatic.net/QOqWo1nZ.gif
  [2]: https://i.sstatic.net/UD3YBAjE.gif
