# Stack Overflow Question 76571246

- Question ID: 76571246
- Title: why is my generic v-for key giving a type error in Vue 3.3?
- URL: https://stackoverflow.com/questions/76571246/why-is-my-generic-v-for-key-giving-a-type-error-in-vue-3-3
- Question author: Soviut
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My app uses Vue 3.3.4 which added support for generics in single file components. My component is a generic list that loops over a set of `items` passed as a prop. Additionally, there is an `itemKey` prop for keying the `v-for` loop.

```vue
<script setup lang="ts" generic="T, K extends keyof T">
defineProps<{
  items: Array<T>
  itemKey: K
}>()
</script>

<template>
  <ul>
    <li v-for="item in items" :key="item[itemKey]">
      <slot :item="item" />
    </li>
  </ul>
</template>
```

The `:key="item[itemKey]"` gets highlighted and the following error is shown

```
Type '[{ type: PropType<K>; required: true; }] extends [Prop<infer V, infer D>] ? unknown extends V ? IfAny<V, V, D> : V : { type: PropType<K>; required: true; }' cannot be used to index type 'T'.
```

It should be noted that this is only a type error; the code itself runs.

Why is my `itemKey` being misinterpreted?

-----

**TEMPORARY SOLUTION:** Use an inline `//@ts-ignore` in the `:key` prop.

```vue
<li
  v-for="(item, i) in items"
  :key="
    //@ts-ignore
    item[itemKey]
  "
>
```
