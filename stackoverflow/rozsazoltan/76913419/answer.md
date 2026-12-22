# Stack Overflow Question 76913419 — Answers

- Question ID: 76913419
- Question title: How context bind on click in Vue?
- Question URL: https://stackoverflow.com/questions/76913419/how-context-bind-on-click-in-vue
- Question author: Viktor Bylbas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76913676
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76913419/how-context-bind-on-click-in-vue/76913676#76913676
- Question author: Viktor Bylbas

### Answer Markdown

- [Event Handling](https://vuejs.org/guide/essentials/event-handling.html#listening-to-events) - Vue Docs

By default, left-click triggers the `@click` event, and right-click triggers the `@contextmenu` event, so similar to native JavaScript, you only need to declare the function to be executed when the event occurs.

- [`methods()`](https://vuejs.org/api/options-state.html#methods) - Vue Docs

In the `methods` section, you declare functions within an object, so you just need to use commas between the functions instead of semicolons. Also, follow the pattern I demonstrated for the functions, but you can refer to the example in the attached documentation as well.

The example code you showed follows the structure of the Options API based on its appearance. Therefore, I will provide the example code in my response accordingly.

#### Example with Options API
```html
<template>
  <div>
    <li @click="(event) => itemClick(event)">Test</li>
  </div>
</template>

<script>
export default {
  methods: {
    itemClick(event) {
      // context.someFunction(); // this doesn't make sense
      this.someFunction(); // call methods.someFunction()
    }, // <--- need use , instead of ; because methods is object, where itemClick() and someFunction() functions will elements of object
    someFunction() {
      // ...
    }
  }
}
</script>
