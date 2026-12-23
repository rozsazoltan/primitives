# Stack Overflow Question 77076816 — Answers

- Question ID: 77076816
- Question title: vue.js @emit is not picked up by parent
- Question URL: https://stackoverflow.com/questions/77076816/vue-js-emit-is-not-picked-up-by-parent
- Question author: M.Koops
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77076849
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77076816/vue-js-emit-is-not-picked-up-by-parent/77076849#77076849
- Question author: M.Koops

### Answer Markdown

## Child Element

A child element needs to declare the emits.

##### Options API

```js
export default {
  emits: ['first-emit-name', 'second-emit-name'],
}
```

##### Composition API

```js
const emit = defineEmits(['first-emit-name', 'second-emit-name'])
```

After this, it will forward the declared emits to the parent element in Vue.

##### Options API

```js
this.$emit('first-emit-name')
this.$emit('second-emit-name')
```

##### Composition API

```js
// After const emit declaration
emit('first-emit-name')
emit('second-emit-name')
```

## Parent Element

```html
<ChildElement @first-emit-name="(e) => ..." @second-emit-name="(e) => ...">
```
