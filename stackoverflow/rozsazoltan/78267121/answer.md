# Stack Overflow Question 78267121 — Answers

- Question ID: 78267121
- Question title: How to expose @click event handler on a slot to parent so the parent can bind it to an element passed to that slot with v-bind like in Vuetify?
- Question URL: https://stackoverflow.com/questions/78267121/how-to-expose-click-event-handler-on-a-slot-to-parent-so-the-parent-can-bind-it
- Question author: FieryRider
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78267617
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78267121/how-to-expose-click-event-handler-on-a-slot-to-parent-so-the-parent-can-bind-it/78267617#78267617
- Question author: FieryRider

### Answer Markdown

### Solution # 1 (`props.onClick`, if you want to pass many properties)
Pass a reactive props object to `v-bind` where you embed the `@click` event into a property named `onClick`. See the example.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const MyComponent = {
      template: `
        <div>
          <slot name="activator" :activatorProps="activatorProps"></slot>
        </div>
      `,
      setup() {    
        const activatorProps = reactive({
          onClick: () => alert('expand')
        })

        return {
          activatorProps 
        }
      }
    }

    const app = createApp({
      template: `
        <MyComponent>
          <template #activator="{ activatorProps }">
            <button type="button" v-bind="activatorProps">Expand me</button>
          </template>
        </MyComponent>
      `,
    })

    app.component('MyComponent', MyComponent)
    app.mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app"></div>

<!-- end snippet -->

### Solution # 2 (if you want to pass a function alone)

Alternatively, you can also pass just the `onClick` function under its original name, expand, as mentioned in the question.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, reactive } = Vue

    const MyComponent = {
      template: `
        <div>
          <slot name="activator" :expand="expand"></slot>
        </div>
      `,
      setup() {    
        const expand = () => alert('expand')

        return {
          expand 
        }
      }
    }

    const app = createApp({
      template: `
        <MyComponent>
          <template #activator="{ expand }">
            <button type="button" @click="expand">Expand me</button>
          </template>
        </MyComponent>
      `,
    })

    app.component('MyComponent', MyComponent)
    app.mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app"></div>

<!-- end snippet -->

For my StackOverflow runnable example, I had to use CDN format. Feel free to break down the components into separate files and use the `<template>` HTML tag and `<script setup>` for Composition API, of course.
