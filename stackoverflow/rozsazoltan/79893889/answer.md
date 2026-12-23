# Stack Overflow Question 79893889 — Answers

- Question ID: 79893889
- Question title: How to correctly react to a promise in Vue/axios
- Question URL: https://stackoverflow.com/questions/79893889/how-to-correctly-react-to-a-promise-in-vue-axios
- Question author: SK19
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79893895
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79893889/how-to-correctly-react-to-a-promise-in-vue-axios/79893895#79893895
- Question author: SK19

### Answer Markdown

The cause of the error is that `axios.post` is asynchronous, so it returns a Promise rather than the server's response immediately. If you're interested in the result, you need to wait for it using await.

```js
await axios.post('http://localhost:8080/api/v1/public/account/nickname', nickname.value, {
  headers: { 'content-type': 'text/plain' }
});
```

The `checkNickname` runs once and is not reactive. Display the `<span>` using a variable instead of a function. Then, use `watch` to observe changes to the `nickname`.

```html
<script setup>
import { ref, watch } from 'vue';
import axios from 'axios';

const nickname = ref('');
const isTaken = ref(false);

watch(nickname, async (newName) => {
  isTaken.value = false; // If the axios request fails with an error, isTaken is already false

  if (newName.length === 0) {
    return;
  }

  isTaken.value = await axios.post('http://localhost:8080/api/v1/public/account/nickname', newName.trim(), {
    headers: { 'content-type': 'text/plain' }
  }).then(response => !Boolean(response.data), () => true);
});
</script>

<template>
  <div>
    <form @submit.prevent>
      <input v-model="nickname" placeholder="Enter nickname" />
      <span v-show="isTaken" style="color: red;">Nickname taken!</span>
    </form>
  </div>
</template>
```

To avoid sending a request to the server on every keystroke, you can use debounce or trigger the request on blur instead of using `watch`.

Debounce is probably more reliable because it doesn't require leaving the input field - it activates automatically after typing has stopped.

Some example for debounce function:
* [Debounce in JavaScript](https://stackoverflow.com/a/75988895/15167500)
* https://vueuse.org/shared/usedebouncefn
* https://www.npmjs.com/package/vue-debounce
