# Stack Overflow Question 75458911 — Answers

- Question ID: 75458911
- Question title: Vuejs v-model with 2-dimensional array dynamic name
- Question URL: https://stackoverflow.com/questions/75458911/vuejs-v-model-with-2-dimensional-array-dynamic-name
- Question author: mpalencia
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76535269
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75458911/vuejs-v-model-with-2-dimensional-array-dynamic-name/76535269#76535269
- Question author: mpalencia

### Answer Markdown

### Re-build by your code (not working, see error)

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref, reactive } = Vue

    const app = createApp({
      setup() {
        // Simulate props
        const { brands, colors } = reactive({
          brands: ['brand_a', 'brand_b'],
          colors: ['red', 'blue'],
        })
        
        // Simulate data.shirt_count
        const shirt_count = ref({})
        
        return { brands, colors, shirt_count }
      },
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <h2>Solution</h2>
      <div v-for="brand in brands" >
        <div v-for="color in colors" >
          <input type="text" v-model="shirt_count[brand][color]" />
        </div>
      </div>
      <h2>shirt_count[]</h2>
      <div>{{ shirt_count }}</div>
    </div>

<!-- end snippet -->

The problem is that `shirt_count` is an object where `brands` "key-value" pairs can be declared, but in order to create a sub-objects, you need to declare them first before inserting the `colors` key-value pairs into the sub-object. Therefore, you need to process the `props.brands` and `props.colors` and build the `shirt_count` using them.

### Solution (working, build shirt_count, declare objects)

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // CDN Vue Import
    const { createApp, ref, reactive } = Vue

    const app = createApp({
      setup() {
        // Simulate props
        const { brands, colors } = reactive({
          brands: ['brand_a', 'brand_b'],
          colors: ['red', 'blue'],
        })
        
        // Simulate data.shirt_count
        const shirt_count = ref({})
        
        // Solution --> build structure
        brands.forEach((brand) => {
          shirt_count.value[brand] = {}
          colors.forEach((color) => shirt_count.value[brand][color] = null)
        })
        
        return { brands, colors, shirt_count }
      },
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <h2>Solution</h2>
      <div v-for="brand in brands" >
        <div v-for="color in colors" >
          <input type="text" v-model="shirt_count[brand][color]" />
        </div>
      </div>
      <h2>shirt_count[]</h2>
      <div>{{ shirt_count }}</div>
    </div>

<!-- end snippet -->
