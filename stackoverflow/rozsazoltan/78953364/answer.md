# Stack Overflow Question 78953364 — Answers

- Question ID: 78953364
- Question title: How to access dynamically defined ref
- Question URL: https://stackoverflow.com/questions/78953364/how-to-access-dynamically-defined-ref
- Question author: Nicolas
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78954103
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78953364/how-to-access-dynamically-defined-ref/78954103#78954103
- Question author: Nicolas

### Answer Markdown

_Although [@Nicolas found the answer to their question](https://stackoverflow.com/a/78953400/15167500), I'll leave a more detailed explanation and clarification here._ The documentation he referenced provides a partial answer to the question. The code he wrote is unclear and does not align with the guidelines provided in the documentation.

### Vue 3.5 or above (new)

Starting from Vue 3.5, a special ref called templateRef has been introduced. To use it effectively, it is recommended to review the example in the documentation.

> When `ref` is used inside `v-for`, **the corresponding ref should contain an Array value**, which will be populated with the elements after mount:
> 
> ```html
> <script setup>
> import { ref, useTemplateRef, onMounted } from 'vue'
> 
> const list = ref([
>   /* ... */
> ])
>
> // Declare array for the dynamic collection of refs
> // CHANGED: The variable name can differ from the value of the Template element's ref attribute. ---> in my example itemRefs custom-name related to ref="items"
> const itemRefs = useTemplateRef('items')
> 
> onMounted(() => console.log(itemRefs.value))
> </script>
> 
> <template>
>   <ul>
>     <li v-for="item in list" ref="items">
>       {{ item }}
>     </li>
>   </ul>
> </template>
> ```
>
> Source: [Refs inside `v-for`](https://vuejs.org/guide/essentials/template-refs.html#refs-inside-v-for)

This way, you can dynamically create an array of refs.

In the past, a reactive reference to a Template element could be made with the `ref(null)` declaration. Previously, there was a strict rule that the name of the declared ref variable had to match the string in the Template element's ref attribute. From now on, with `useTemplateRef('ref-attribute-value')`, the variable name is no longer bound by this constraint.

Similarly, to create a dynamic ref array in the past, you had to declare an empty array ref with a strict variable name. Now, you can simply use `useTemplateRef` paired with `v-for`.

##### Use dynamically Template ref-attribute value

The value passed to useTemplateRef can also be dynamic:

```html
<script setup>
import { useTemplateRef} from 'vue'

const dynamicName = "inputDynamicRefName"
const input = useTemplateRef(dynamicName)
</script>

<template>
  <div>
    <input :ref="dynamicName" />
  </div>
</template>
```



* [Accessing the Refs alias `useTemplateRef` (refer to single Template element)](https://vuejs.org/guide/essentials/template-refs.html#accessing-the-refs) - Vue Docs
* [Refs inside `v-for` (refer to multiple Template elements by `v-for`)](https://vuejs.org/guide/essentials/template-refs.html#refs-inside-v-for) - Vue Docs

<br><br>

### Usage before 3.5 (old)

Previously, you had to declare an empty array of refs, which, when injected alongside a `v-for`, achieved a similar result.

> ```html
> <script setup>
> import { ref, useTemplateRef, onMounted } from 'vue'
> 
> const list = ref([
>   /* ... */
> ])
> 
> // Declare array for the dynamic collection of refs
> // IMPORTANT: The variable name must strictly match the value of the Template element's ref attribute! ---> itemRefs
> const itemRefs = ref([]) // from 3.5 can use useTemplateRef()
> 
> onMounted(() => console.log(itemRefs.value))
> </script>
> 
> <template>
>   <ul>
>     <li v-for="item in list" ref="itemRefs">
>       {{ item }}
>     </li>
>   </ul>
> </template>
> ```
>
> Source: [Refs inside `v-for`](https://vuejs.org/guide/essentials/template-refs.html#refs-inside-v-for)

##### Use dynamically Template ref-attribute value

Essentially, after creating an object, we can add the element obtained through the `ref attribute` as a property of that object.

```html
<script setup>
import { reactive } from 'vue'

const dynamicName = "inputDynamicRefName"
const inputs = reactive({})

// It has nothing to do with the new useTemplateRef; I named it similarly only because of the similar functionality
const setTemplateRef = (key, el) => {
  inputs[key] = el
}
</script>

<template>
  <div>
    <input :ref="(el) => setTemplateRef(dynamicName, el)" />
  </div>
</template>
```

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-html -->

    <script setup>
    import { reactive, onMounted } from 'vue'

    const things = reactive({})

    const setTemplateRef = (id, el) => {
      things[id] = el
    }

    onMounted(() => {
      console.log(things.value)
    })
    </script>

    <template>
      <div v-for="(thing, index) in someListOfObject" :key="thing.id">
        <div :ref="(el) => setTemplateRef(thing.id, el)">
          hi!
        </div>
      </div>
    </template>

<!-- end snippet -->

* [Function Refs alias `:ref="(el) => ..."` (refer to single Template element by ref function)](https://vuejs.org/guide/essentials/template-refs.html#function-refs)
