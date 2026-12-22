# Stack Overflow Question 78963471

- Question ID: 78963471
- Title: Tailwind Peer class not working while using Vue components
- URL: https://stackoverflow.com/questions/78963471/tailwind-peer-class-not-working-while-using-vue-components
- Question author: 8SIXSector
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

- Tailwind Version: **3.4.10**
- Vue Version: **3.5.3**
- Vite Verison: **5.4.3**

**App.vue**
```html
<script setup lang="ts">
import ParentComp from "./components/ParentComp.vue";
</script>

<template>
  <ParentComp />
</template>
```

**ParentComp.vue**
```html
<script setup lang="ts">
import ChildComp from "./ChildComp.vue";
</script>

<template>
  <div class="peer text-3xl bg-emerald-700">
    <ChildComp child-num="1" />
    <ChildComp child-num="2" />
  </div>
</template>
```

**ChildComp.vue**
```html
<script setup lang="ts">
const props = defineProps<{
  childNum: string
}>();
</script>

<template>
  <h1 class="peer-first:bg-green-600 peer-last:bg-red-600">
    Child {{ childNum }}
  </h1>
</template>
```

### What I'm trying to do

I want the first child have a green background and the second (last element) to have a red background.

### Expected result

First child will `bg-green-600`, second child will `bg-red-600`.

[![expected result][1]][1]

### Current result

Got children with `bg-emerald-700` background from parent-element.

[![current result][2]][2]


  [1]: https://i.sstatic.net/FyhPTPAV.png
  [2]: https://i.sstatic.net/O9gpQkV1.png
