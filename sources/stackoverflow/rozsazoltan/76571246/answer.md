# Stack Overflow Question 76571246 — Answers

- Question ID: 76571246
- Question title: why is my generic v-for key giving a type error in Vue 3.3?
- Question URL: https://stackoverflow.com/questions/76571246/why-is-my-generic-v-for-key-giving-a-type-error-in-vue-3-3
- Question author: Soviut
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76589442
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76571246/why-is-my-generic-v-for-key-giving-a-type-error-in-vue-3-3/76589442#76589442
- Question author: Soviut

### Answer Markdown

### Reflection to your code

[![original code][1]][1]

This is **because the type of `itemKey` is generic** in the component definition and is only known at runtime. Therefore, the static type checking of TypeScript cannot determine exactly which key it refers to.

It is necessary to provide a more specific type definition for `items[]`.

[![type of :key on vue][2]][2]

In Vue, the `:key` attribute expects `string`, `number`, or `symbol` values. Therefore, if the type of `item[itemKey]` matches one of these types, we use it as the key otherwise, we don't.

<br>

### Solution # 1 - `T extends U ? U : never` - TypeScript 2.8 and above

In this case, we assume that every value in the object `T` can be a valid key. After all, by using `item[itemKey]`, we essentially made this assertion, which is causing the error.

```ts
Array<{ [key in keyof T]: T[key] extends string | number | symbol ? T[key] : never }>
```

The `items` prop is an array where, based on the keys (`keyof T`) of the `T` type, it selects the types from `T[key]` that are `string`, `number`, or `symbol`. If the types are not one of these, it returns the `never` type.

This ensures that only `string`, `number`, or `symbol` values can be assigned to the `:key` attribute.

```html
<script setup lang="ts" generic="T, K extends keyof T">
defineProps<{
  items: Array<{ [key in keyof T]: T[key] extends string | number | symbol ? T[key] : never }>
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

<br><br>

### Solution # 2 (declare `item[itemKey]` type)

If the object can contain values of different types, it may not be worth the effort to perform precise type checking. It is advisable to declare `item[itemKey] as a value that meets our expectations for later use. Additionally, you may consider writing runtime JavaScript checks to verify the type of item[itemKey], allowing you to display an error message in the console as an error during development mode.

```html
<script setup lang="ts" generic="T, K extends keyof T">
defineProps<{
  items: Array<T>
  itemKey: K
}>()
</script>

<template>
  <ul>
    <li v-for="item in items" :key="(item[itemKey as K] as string | number | symbol)">
      <slot :item="item" />
    </li>
  </ul>
</template>
```

<br><br>

### Solution # 3 (convert to string)

If you want to ensure that the `:key` attribute receives a string value, you can simply convert the `item[itemKey]` value to a string. By doing so, TypeScript won't raise any issues because regardless of the actual type of `item[itemKey]`, you have explicitly converted it to a string, which satisfies the requirements of the `:key` attribute.

```html
<script setup lang="ts" generic="T, K extends keyof T">
defineProps<{
  items: Array<T>
  itemKey: K
}>()
</script>

<template>
  <ul>
    <li v-for="item in items" :key="String(item[itemKey as K])">
      <slot :item="item" />
    </li>
  </ul>
</template>
```


  [1]: https://i.sstatic.net/QA62T.png
  [2]: https://i.sstatic.net/76WEP.png
