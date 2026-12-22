# Stack Overflow Question 78571078 — Answers

- Question ID: 78571078
- Question title: Vue: Access v-slot variables from JS
- Question URL: https://stackoverflow.com/questions/78571078/vue-access-v-slot-variables-from-js
- Question author: Nicola Carminati
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78571222
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78571078/vue-access-v-slot-variables-from-js/78571222#78571222
- Question author: Nicola Carminati

### Answer Markdown

### Original comment

> It might help if you look at some examples: [transfer of variables and functions in slots (stackoverflow.com)](https://stackoverflow.com/a/78267617/15167500), [Slots (vuejs.com)](https://vuejs.org/guide/components/slots#named-slots). Declare `<slot name="customSlotName" :fields :period :error>` in YourComponent.vue, and can use `<YourComponent><template #customSlotName="{ fields, period, error }"></YourComponent>`. Default name will "default" to slot, if you don't set name attribute in `<slot>`, what can use `<template #default>`.

### Example

In Vue.js, a slot is a way to render content from a child component into a parent component. Slots allow you to pass variables and functions from the child component to the parent component.

- [Slots, named slots, paramteres, etc.](https://vuejs.org/guide/components/slots) - Vue.js Docs

### How to can declare a `<slot>` in a Component

To declare a slot in your Vue component, you can use the `<slot>` element with a `name` attribute:
```html
<!-- YourComponent.vue -->
<template>
  <div>
    <slot name="customSlotName" :fields="fields" :period="period" :error="error">
       Can write default content here, but it's just a optional
    </slot>
  </div>
</template>

<script setup>
const fields = ['field1', 'field2']
const period = 'daily'
const error = null
</script>
```

### How to can change content of `<slot>` when use `YourComponent.vue`

To use the slot in your parent component, you can wrap it with a `<template>` element and use the `#` symbol to specify the name of the slot:
```html
<!-- App.vue -->
<template>
  <YourComponent>
    <template #customSlotName="{ fields, period, error }">
      <!-- Use the variables here -->
      {{ fields }}
      {{ period }}
      {{ error ? 'Error!' : '' }}
    </template>
  </YourComponent>
</template>

<script setup>
import YourComponent from './components/YourComponent.vue'
</script>
```
