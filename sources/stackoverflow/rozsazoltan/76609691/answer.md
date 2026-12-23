# Stack Overflow Question 76609691 — Answers

- Question ID: 76609691
- Question title: How to use Vue 3 with JSX syntax in CDN mode？
- Question URL: https://stackoverflow.com/questions/76609691/how-to-use-vue-3-with-jsx-syntax-in-cdn-mode
- Question author: XGG
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76609794
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76609691/how-to-use-vue-3-with-jsx-syntax-in-cdn-mode/76609794#76609794
- Question author: XGG

### Answer Markdown

> Babel cannot be configured in a CDN mode with Vue.js. You need a processor like Webpack, Rollup, or Vite, etc., for that purpose.
>
> Source: comment

Instead of using CDN applications, it's generally more convenient to use a build tool, so you can easily customize the production code (e.g., minify it) while keeping the convenience of the development code.

You can easily create a project with Vue.js and JSX syntax support using [vuejs/create-vue](https://github.com/vuejs/create-vue).

### Alternative: Use CDN with `Template`

Similar solution to what you want to achieve. However, this doesn’t solve the problem you want to use Babel for.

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
