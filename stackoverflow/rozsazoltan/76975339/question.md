# Stack Overflow Question 76975339

- Question ID: 76975339
- Title: Vue 3 - Testing ref's focus() method
- URL: https://stackoverflow.com/questions/76975339/vue-3-testing-refs-focus-method
- Question author: Gideon Oduro
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm having some issues trying to figure out why my very simple test case keeps failing. I'm trying to learn how testing in Vue works and have very simple test, where `element.focus()` is trigger `onMount(() => /* see implementation 👇*/)`.

Here is my component:
```html
<script setup>
import { ref, onMounted } from 'vue';

const myInputRef = ref<HTMLInputElement | null>(null);
onMounted(() => {
  if (myInputRef.value) {
    myInputRef.value.focus();
  }
});
</script>

<template>
  <input ref="myInputRef" name="my-input" type="text">
  <label for="my-input">input:</label>
</template>
```

and my test case: 
```js
describe('App', () => {
  it('should auto focus input element', async () => {
    const wrapper = mount(App);
    const inputElement = wrapper.find('input');

    expect(inputElement.exists()).toBeTruthy();
    await nextTick();
    expect(document.activeElement).toBe(inputElement.element);
  });
});
```

The result is that, `expect(inputElement.exists()).toBeTruthy()` evaluates fine but 
`expect(document.activeElement).toBe(inputElement.element)` results in:

> **AssertionError**: expected `<body></body>` to be `<input name="my-input" …(1)></input>` // Object.is equality

[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/wrKTe.png

What am I not understanding?
