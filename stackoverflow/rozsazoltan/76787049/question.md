# Stack Overflow Question 76787049

- Question ID: 76787049
- Title: Rendering object as Dropdown in PrimeVue
- URL: https://stackoverflow.com/questions/76787049/rendering-object-as-dropdown-in-primevue
- Question author: nrgyzer
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using the following script to render a Dropdown using PrimeVue:

```vuejs
<template lang="pug">
Dropdown#tag(v-model="tag" :options="tags")
</template>

<script setup>
import axios from 'axios'
import { ref, onMounted } from 'vue'

const tag = ref()
const tags = ref([])

onMounted(() => {
  tags.value = []

  Promise.all([
    axios.get('/api/v1/tags')
// ... some more requests here
  ]).then(([respTags]) => {
    tags.value = respTags.data
  }).catch($error => {
    toast.add({ severity: 'error', detail: $error, life: 3000 });
  }).finally(() => {
    isLoading.value = false
  })
})

</script>
```

My problem is that `respTags` is an object like `{tag1: {version: "1.2.3"}, tag2: {version: "1.2.4"}}` and when I pass it to the dropdown, it says `[Vue warn]: Invalid prop: type check failed for prop "options". Expected Array, got Object`.

My goal is that the key of the object (`tag1`, `tag2`...) are used as value and `version` is used as the label.

I know that I can do it using a for loop, but is there any chance to prevent implementing a separate loop for doing this?
