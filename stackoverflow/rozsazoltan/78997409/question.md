# Stack Overflow Question 78997409

- Question ID: 78997409
- Title: Vue - passing a data list to child component
- URL: https://stackoverflow.com/questions/78997409/vue-passing-a-data-list-to-child-component
- Question author: Chobbit
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've looked over a few answers on here like this [one](https://stackoverflow.com/questions/39287351/vue-passing-data-to-child-component) and as far as I can see this should work to pass imported JSON data from the parent to the child component. 

The import and looping through data works fine if I do it all in the parent with a `v-for`:
```html
<div v-for="(product, index) in productData" :key="index">{{product}}</div>
```

But I just can't get it to work if the loop is done in the child component.

**Parent Component**
```html
<script>
import productData from './assets/products.json'
import ChildComponent from './components/ChildComponent.vue'

export default {
  name: 'App',
  components: {
    ChildComponent
  },
  data(){
    return{
      productData: productData.products
    }
  }
}
</script>

<template>
  <ChildComponent :productsData="productData" />
</template>
```

**Child Component**
```html
<template>
  <div v-for="(product, index) in productData" :key="index">{{product}}</div>
</template>
```

However this doesn't render the looped data like it did when done in just the parent component and I can't see what's wrong from researching. 
