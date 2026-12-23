# Stack Overflow Question 79403873

- Question ID: 79403873
- Title: How can recreate a React useState in Vue?
- URL: https://stackoverflow.com/questions/79403873/how-can-recreate-a-react-usestate-in-vue
- Question author: youssefrag
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to create a toggle functionality to make a search bar appear and reappear by pressing on a button. I am unsure to why this code is wrong. Does anyone have any insight?

```html
<template>
  <button
    @click="toggleSearchBar"
    v-if="! searchBarOpen"
  >
    Open Search bar
  </button>
  <div
    v-else
  >
    <input />
    <button
      @click="toggleSearchBar"
    >
    </button>
  </div>
<template>

<script setup>
import { ref } from "vue";

let searchBarOpen = ref(false);

const toggleSearchBar = () => {
  if (searchBarOpen) {
    searchBarOpen = false;
  } else {
    searchBarOpen = true;
  }
  console.log({ searchBarOpen });
};
</script>
```
