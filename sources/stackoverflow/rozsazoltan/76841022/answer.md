# Stack Overflow Question 76841022 — Answers

- Question ID: 76841022
- Question title: adding image in between v-for in vuetify
- Question URL: https://stackoverflow.com/questions/76841022/adding-image-in-between-v-for-in-vuetify
- Question author: LunaNona
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76841047
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76841022/adding-image-in-between-v-for-in-vuetify/76841047#76841047
- Question author: LunaNona

### Answer Markdown

### Solution

You can create it in multiple ways. One thing is certain: the array must be well-structured. For example, a possible approach could be that some elements of the array contain text, while other elements contain images, and you display them sequentially. This way, the first element is text, the second is an image, and the third can be another text variation.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const app = createApp({
      setup() {
        const list = reactive([{
          id: 1,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }, {
          id: 2,
          imageSrc: "https://picsum.photos/200/300"
        }, {
          id: 3,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }])

        return { list }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div v-for="item of list">
        <div v-if="item.text">{{ item.text }}</div>
        <div v-if="item.imageSrc">
          <img :src="item.imageSrc" />
        </div>
      </div>
    </div>

<!-- end snippet -->

### Solution # 2

Alternatively, you can decide to associate an image with each of the texts they belong to. For example, I choose to have 2 texts, and the second one is associated with an image:

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const app = createApp({
      setup() {
        const list = reactive([{
          id: 1,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }, {
          id: 2,
          imageSrc: "https://picsum.photos/200/300",
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }])

        return { list }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div v-for="item of list">
        <div v-if="item.imageSrc">
          <img :src="item.imageSrc" />
        </div>
        <div v-if="item.text">{{ item.text }}</div>
      </div>
    </div>

<!-- end snippet -->

### Solution # 3

If you want to consistently position an image between the 1st and 2nd elements, as well as between the 2nd and 3rd elements, etc., you can declare them in the HTML template as well. You just need to use a v-if condition to specify when they should appear.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const app = createApp({
      setup() {
        const list = reactive([{
          id: 1,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }, {
          id: 2,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }, {
          id: 3,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }, {
          id: 4,
          text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime mollitia,
    molestiae quas vel sint commodi repudiandae consequuntur voluptatum laborum
    numquam blanditiis harum quisquam eius sed odit fugiat iusto fuga praesentium
    optio, eaque rerum!`
        }])

        return { list }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <div v-for="item of list">
        <!-- Pre-Declared Image between ID-1 and ID-2 -->
        <img v-if="item.id === 2" src="https://picsum.photos/200/300" alt="between 1 and 2" />
        
        <!-- Pre-Declared Image between ID-2 and ID-3 -->
        <img v-if="item.id === 3" src="https://picsum.photos/300/300" alt="between 2 and 3" />
        
        <!-- Pre-Declared Image between ID-3 and ID-4 -->
        <img v-if="item.id === 4" src="https://picsum.photos/500/300" alt="between 3 and 4" />

        <!-- Text -->
        <div v-if="item.text">{{ item.text }}</div>
      </div>
    </div>

<!-- end snippet -->

### Summary

In summary, what you are asking for can be achieved in many different ways. The image should always have its place in your array, either as a separate item or associated with another item.
