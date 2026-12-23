# Stack Overflow Question 78997409 — Answers

- Question ID: 78997409
- Question title: Vue - passing a data list to child component
- Question URL: https://stackoverflow.com/questions/78997409/vue-passing-a-data-list-to-child-component
- Question author: Chobbit
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78997433
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78997409/vue-passing-a-data-list-to-child-component/78997433#78997433
- Question author: Chobbit

### Answer Markdown

* [Props](https://vuejs.org/guide/components/props.html#props) - Vue Docs
* [Vue.js 2 passing prop object to child component](https://stackoverflow.com/a/45195540/15167500) - StackOverflow answer

**ParentComponent.vue**
```html
<template>
  <ChildComponent :productsData="productData" />
</template>

<script>
import productData from './assets/products.json'
import ChildComponent from './components/ChildComponent.vue'

export default {
  name: 'App',
  components: {
    ChildComponent
  },
  data() {
    return {
      productData: productData.products
    };
  }
};
</script>
```

**ChildComponent.vue**
```html
<template>
  <div v-for="(product, index) in productsData" :key="index">
    {{ product }}
  </div>
</template>

<script>
export default {
  name: 'ChildComponent',
  props: {
    productsData: {
      type: Array,
      required: true
    }
  }
};
</script>
```
