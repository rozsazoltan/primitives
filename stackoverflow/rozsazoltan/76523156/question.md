# Stack Overflow Question 76523156

- Question ID: 76523156
- Title: component is not defined, Vue
- URL: https://stackoverflow.com/questions/76523156/component-is-not-defined-vue
- Question author: arman0182
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Vue component is not defined: it shows in console log after I moved the button from index.blade.php to FollowButton.vue, vue 3, laravel 8. You can see the code below.

Here is the `app.js`
```js
import { createApp } from 'vue';

components.forEach(component => app.component(component.name, component))

const app = createApp({}).component(
  'follow-button',
  require('./components/FollowButton').default
);

app.mount('#app');
```
    
And here is the `FollowButton.vue`
```html
<template>
  <div>
    <button class="btn btn-primary ml-4" >Follow</button>
  </div>
</template>

<script>
  export default {
    mounted() {
      console.log('Component mounted.')
    }
  }
</script>
```
