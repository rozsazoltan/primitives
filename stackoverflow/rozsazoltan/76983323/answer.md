# Stack Overflow Question 76983323 — Answers

- Question ID: 76983323
- Question title: Vue Transition not working with v-autocomplete
- Question URL: https://stackoverflow.com/questions/76983323/vue-transition-not-working-with-v-autocomplete
- Question author: KorbenDose
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76983341
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76983323/vue-transition-not-working-with-v-autocomplete/76983341#76983341
- Question author: KorbenDose

### Answer Markdown

You should add the `v-if` to the first child of it, not to the Transition.

```js
<Transition name="fade">
  <v-autocomplete
    v-if="isActive"
    :items="[1,2,3]"
  ></v-autocomplete>
</Transition>
```

- [Vue Example for Transition using](https://vuejs.org/guide/built-ins/transition.html#the-transition-component) - Vue Docs

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue
    const { createVuetify } = Vuetify

    const vuetify = createVuetify()

    const app = createApp({
      setup() {
        const isActive = ref(true)
        
        return { isActive }
      }
    })
    app.use(vuetify).mount('#app')

<!-- language: lang-css -->

    .fade-enter-active,
    .fade-leave-active {
      transition: opacity 0.5s ease;
    }

    .fade-enter-from,
    .fade-leave-to {
      opacity: 0;
    }

<!-- language: lang-html -->

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/vuetify@3.3.1/dist/vuetify.min.css">

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/vuetify@3.3.1/dist/vuetify.min.js"></script>

    <div id="app">
      <v-btn @click="isActive = !isActive">Toggle</v-btn>
      <Transition name="fade">
        <v-autocomplete
          v-if="isActive"
          :items="[1,2,3]"
        ></v-autocomplete>
      </Transition>
    </div>

<!-- end snippet -->
