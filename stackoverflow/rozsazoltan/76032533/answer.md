# Stack Overflow Question 76032533 — Answers

- Question ID: 76032533
- Question title: Data error not coming from Vue 3 browser refresh
- Question URL: https://stackoverflow.com/questions/76032533/data-error-not-coming-from-vue-3-browser-refresh
- Question author: Beggy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76032628
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76032533/data-error-not-coming-from-vue-3-browser-refresh/76032628#76032628
- Question author: Beggy

### Answer Markdown

You are overriding a reactive object in your code. The purpose of `ref()` and `reactive()` is to make constant manipulation immediately detectable by Vue. In contrast, if you declare a reactive array called `permissions`, but then manipulate the entire object instead of the reactive array, it won't work as intended.

**BAD**
<br> **Overriding is not a good practice**
```js
let permissions = ref([])
permissions = data.permissions // don't use this - now you dropped ref([]) and redeclare permissions as not reactive array
```

**GOOD**
<br>**Manipulating the reactive array is the right approach**
<br>(and it's worth noting that the `permissions` variable can be declared as a `const`, since we don't want to change its value - it remains a reactive array throughout)
```js
const permissions = ref([])
permissions.value = data.permissions // successfully - just modified items of reactive object
```

More information: https://vuejs.org/api/reactivity-core.html#ref
