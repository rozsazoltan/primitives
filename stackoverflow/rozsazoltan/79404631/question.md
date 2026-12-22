# Stack Overflow Question 79404631

- Question ID: 79404631
- Title: How to open modal located in child component from parent when button clicked?
- URL: https://stackoverflow.com/questions/79404631/how-to-open-modal-located-in-child-component-from-parent-when-button-clicked
- Question author: base
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Parent has a button. When button is clicked how can we let the Child component know to open the modal?

**Parent.vue**
```html
<script setup>
import Child from "Child.vue";
</script>

<template>
  <button onClick=""> // open modal when button clicked
  <Child/>
</template>    
```    

**Child.vue**
```html
<script setup>
import { ref } from "vue";

const openModal = ref(false);
</script>

<template>
  <div>example</div>
</template>
```
