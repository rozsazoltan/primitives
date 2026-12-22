# Stack Overflow Question 76912815 — Answers

- Question ID: 76912815
- Question title: unable to set property disable to a button
- Question URL: https://stackoverflow.com/questions/76912815/unable-to-set-property-disable-to-a-button
- Question author: Amrmsmb
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76912989
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76912815/unable-to-set-property-disable-to-a-button/76912989#76912989
- Question author: Amrmsmb

### Answer Markdown

### Summary

I had to cover a lot in the response - imports, variable passing, slot/template usage - so I've gathered the essential parts at the top.

##### How to give another type value
- `<button disabled="false">` --- string type value: `"false"`
- `<button :disabled="false">` --- boolean type value: `false`
<br><br>
- `<button testProp="123">` --- string type value: `"123"`
- `<button :testProp="123">` --- number type value: `123`
<br><br>
- `<button testProp="text">` --- string type value: `"text"`
- `<button :testProp="'text'">` --- string type value: `"text"`
<br><br>
- `<button testProp="[1, 2, 3]">` --- string type value: `"[1, 2, 3]"`
- `<button :testProp="[1, 2, 3]">` --- array type value: `[1, 2, 3]`
<br><br>
Has variable as `const isDisabled = false;`, then:
- `<button disabled="isDisabled">` --- string type value: `"isDisabled"`
- `<button :disabled="isDisabled">` --- boolean type (by `isDisabled` variable) value: `false`

If we want to pass a variable or a non-string value to an attribute - currently, we want to pass a boolean type - then in every case, a colon must be placed before the variable. This way, the type of the passed value remains unchanged.

##### How to give prop to children element
- `<ChildrenElement propertyName="propertyValue" />`

The use of a colon is applicable in the previous type passing scenario... In the example, I passed the text `propertyValue` as a string to the prop named `propertyName`. Naturally, proper importing of `ChildrenElement` and defining the props within it is essential (as later described).

##### How to use `<slot>` and `<template>`

Using <slot>, you generate a template whose HTML code can be overridden after importing the child element. This is employed when creating a universal component where it's possible that individual elements need to be utilized differently.

<br><br><hr>

### Solution # 1, declare as `property`

- [Vue `props` declaration](https://vuejs.org/guide/components/props.html#props-declaration) - Vue Docs

##### Options API

The use of `defineComponent()` is necessary in the Options API only when using TypeScript.

- [When need `defineComponent()` using](https://stackoverflow.com/a/66957139/15167500) - StackOverflow Answer

In the Options API, you can define your component's properties in the `props` attribute, the value of which you'll need to pass when declaring the component. You can pre-set the property's data type, in this case, `boolean`. You can provide a default value, as in my example, `true`, or you can decide to make the variable mandatory, in which case specifying a default value is not significant. For the sake of quickly illustrating my example, I had to work with a default value.

###### ChildrenButton.vue
```html
<template>
  <div>
    <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
      Test Button
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue' // need with TypeScript using

export default defineComponent({
  props: {
    isDigitizePolygonDisabled: { 
      type: Boolean,
      default: true, // when not required, will can declare default value
      // required: true, // if need required property
    }
  }
})
</script>
```

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp } = Vue

    const app = createApp({
      props: {
        isDigitizePolygonDisabled: { 
          type: Boolean,
          default: true, // when not required, will can declare default value
          // required: true, // if need required property
        }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
        Test Button
      </button>
    </div>

<!-- end snippet -->

##### How to import Children Component to Parent Element (Options API)
- [Component Local Registration](https://vuejs.org/guide/components/registration.html#local-registration) - Vue Docs

If the component containing the button is named `ChildrenButton`, then the declaration within the parent element would look like this:

###### ParentElement.vue
```html
<template>
  <div>
    <ChildrenButton :isDigitizePolygonDisabled="false" />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue' // need with TypeScript using
import ChildrenButton from './path/to/ChildrenButton.vue'

export default defineComponent({
  components: {
    ChildrenButton, // now can use this component on <template>
  }
})
</script>
```


<br>

##### Composition API

In the Composition API, the `defineProps()` function can be used to define properties. Its structure is similar to the example from the previous Options API.

- [How to use `defineProps()`](https://stackoverflow.com/a/76812673/15167500) - StackOverflow Answer
- [`defineProps()`](https://vuejs.org/api/sfc-script-setup.html#defineprops-defineemits) - Vue Docs

###### ChildrenButton.vue
```html
<template>
  <div>
    <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
      Test Button
    </button>
  </div>
</template>

<script lang="ts" setup>
// need use defineProps
const props = defineProps({
  isDigitizePolygonDisabled: { 
    type: Boolean,
    default: true, // when not required, will can declare default value
    // required: true, // if need required property
  }
})
</script>
```

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, defineProps } = Vue

    const app = createApp({
      setup() {
        // need use defineProps
        const props = defineProps({
         isDigitizePolygonDisabled: { 
            type: Boolean,
            default: true, // when not required, will can declare default value
            // required: true, // if need required property
          }
        })
        
        return { props }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
        Test Button
      </button>
    </div>

<!-- end snippet -->

##### How to import Children Component to Parent Element (Composition API)
- [Component Local Registration](https://vuejs.org/guide/components/registration.html#local-registration) - Vue Docs

If the component containing the button is named `ChildrenButton`, then the declaration within the parent element would look like this:

###### ParentElement.vue
```html
<template>
  <div>
    <ChildrenButton :isDigitizePolygonDisabled="false" />
  </div>
</template>

<script lang="ts" setup>
import ChildrenButton from './path/to/ChildrenButton.vue' // now can use this component on <template>
</script>
```

<br><br><hr>

### Solution # 2, declare as `reactive variable`

Instead of setting a `property`, you also have the option to declare a fixed `reactive variable`. In this case, the variable's value cannot be directly assigned from outside.

##### Options API

In the case of the Options API, you can declare such variables within the `data()` property.

- [`data()`](https://vuejs.org/api/options-state.html#data) - Vue Docs

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp } = Vue

    const app = createApp({
      data() {
        return {
          isDigitizePolygonDisabled: true, // declare reactive variable with default variable (not property)
        }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
        Test Button
      </button>
    </div>

<!-- end snippet -->

<br>

##### Composition API

In the Composition API, you have access to the `reactive()` and `ref()` functions. The provided descriptions demonstrate their functionalities well.

- [`ref()`](https://vuejs.org/api/reactivity-core.html#ref) - Vue Docs (reactive core)
- [`reactive()`](https://vuejs.org/api/reactivity-core.html#reactive) - Vue Docs (reactive core)

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    const { createApp, ref } = Vue

    const app = createApp({
      setup() {
        const isDigitizePolygonDisabled = ref(true) // declare reactive variable with default variable (not property)
        
        return { isDigitizePolygonDisabled }
      }
    }).mount('#app')

<!-- language: lang-html -->

    <script src="https://unpkg.com/vue@3.3.4/dist/vue.global.prod.js"></script>

    <div id="app">
      <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
        Test Button
      </button>
    </div>

<!-- end snippet -->

<br><br><hr>

### `slot` and `template` on Vue

Since you want to use `<slot>` in your question, I'll provide an example of how you can properly use it within a child-parent component relationship.

I've already discussed the differences in imports above, and the usage of `<slot>` and `<template>` remains the same in both Options API and Composition API. The example provided was done using the Options API.

- [How to use `<slot>`](https://vuejs.org/guide/components/slots.html#slot-content-and-outlet) - Vue Docs

Multiple `<slot>`s can be placed within a single component. `<slot>`s can be given names. When declaring multiple `<slot>`s, it is mandatory to differentiate them. You will find an example of this in the attached documentation. When declaring in the parent element, the value of a <slot> can be overwritten using a `<template>`. An unnamed `<slot>` can be referenced using an unnamed `<template>`, but its default name is `default`. If you rename a `<slot>`, you need to specify the name of the `<slot>` you want to override in the `<template>`. You can override multiple `<slot>`s simultaneously, as demonstrated in this example.

###### ChildrenButton.vue
```html
<template>
  <div>
    <button id="idDigitizePolygonBtn" class="digitizePolygonBtn" :disabled='isDigitizePolygonDisabled'>
      <slot>
        <strong>Default HTML code here!</strong> <!-- If you don't declare a <template>, the content of the <slot> will appear by default. If a <template> is declared, it overrides the value of the <slot>. -->
      </slot>
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue' // need with TypeScript using

export default defineComponent({
  props: {
    isDigitizePolygonDisabled: { 
      type: Boolean,
      default: true, // when not required, will can declare default value
      // required: true, // if need required property
    }
  }
})
</script>
```

###### ParentElement.vue
```html
<template>
  <div>
    <!-- 1. Without <template>, now will appear content of <slot> -->
    <ChildrenButton :isDigitizePolygonDisabled="false" />

    <!-- 2. With <template>, now will appear content of current element's <template> -->
    <ChildrenButton :isDigitizePolygonDisabled="false">
      <template>New unqiue HTML code here</template>
    </ChildrenButton>

    <!-- 3. With <template>, now will appear content of current element's <template> (just another content) -->
    <ChildrenButton :isDigitizePolygonDisabled="false">
      <template>
        <span style="color: red;">New unqiue HTML code here</span>
      </template>
    </ChildrenButton>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue' // need with TypeScript using
import ChildrenButton from './path/to/ChildrenButton.vue'

export default defineComponent({
  components: {
    ChildrenButton, // now can use this component on <template>
  }
})
</script>
```
