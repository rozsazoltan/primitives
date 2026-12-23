# Stack Overflow Question 78193313

- Question ID: 78193313
- Title: Can't access specific object value of array of objects in Vue 3 deep watcher
- URL: https://stackoverflow.com/questions/78193313/cant-access-specific-object-value-of-array-of-objects-in-vue-3-deep-watcher
- Question author: Ludwig Loth
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I can't access the value of a specific object prop in an array through a deep watcher in Vue3.

I don't know if there's a problem with proxy arrays that are holding proxy objects.

I have the following data structure from a pinia store:

```
rule: [
  {
    key: "root",
    data: "root1 data",
    label: "",
    selectListItems: [
      {
        label: "root1",
        data: "root1",
      },{
        data: "root2",
        label: "root2",
      }
    ]
  }, 
  {
     key: "leaf1",
     data: "leaf1 data",
     label: "",
     selectListItems: [
       {
         data: "leaf1_1",
         label: "leaf1_1",
       },{
         data: "leaf1_2",
         label: "leaf1_2",
       }
     ]
  }
]
```

and later in my `Component.vue` I filled a list like this and defined a watcher

```
<script setup>
const root = store.getRule..find((e) => e.hasOwnProperty('key') && e.key === 'root')
const leaf1= store.getRule..find((e) => e.hasOwnProperty('key') && e.key === 'leaf1')
const listCollection = ref([])

listCollection.value = [{...root},{...leaf1}]

watch(listCollection , (val) => {
...
 console.log(val[0].data)
//expected output: root1 data

 console.log(val[1].data)
//expected output:leaf1 data

// but it both throws: Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'data')

}}, { deep: true })
</script>

<template>
  <div v-for="(item, index) in listCollection">
    <select-list v-model="item.data" :items="item.selectListItems">
       in here is some logic that binds the selected data from selectLstItems to the v-model on click, it works as intened
    </select-list>
  </div>
</template>
```

### Error message in `watch` by `console.log`

> Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'data')
