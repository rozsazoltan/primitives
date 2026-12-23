# Stack Overflow Question 76493412 — Answers

- Question ID: 76493412
- Question title: In Vue3 how to transfer async data to the child component
- Question URL: https://stackoverflow.com/questions/76493412/in-vue3-how-to-transfer-async-data-to-the-child-component
- Question author: Samuel
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76493440
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76493412/in-vue3-how-to-transfer-async-data-to-the-child-component/76493440#76493440
- Question author: Samuel

### Answer Markdown

### Get data

Since `fetchData()` is an asynchronous function and we don't know when it will finish, you need to add the instruction to wait for the `newObject2` variable to receive the result of the `fetchData()` function. The instruction you should use is `await`.

```js
onMounted(async () => {
  testMe.value = await fetchData(); // here
});
```

### Transfer to child component (prop)

```js
startDateTime.value = props.testProps.startDateTime;
```

This line is executed during component initialization and only assigns the value of `testProps.startDateTime` to the `startDateTime` reference once. This means that `startDateTime` will not be automatically updated when `testMe` changes in the parent component.

To make `testProps` update with changes to the `testMe` variable, the child component needs to watch `testProps` and react to its changes. For this purpose, the `onUpdated` lifecycle hook should be used in the child component.

```js
const props = defineProps(['testProps']);

const startDateTime = ref('');

onUpdated(() => {
  startDateTime.value = props.testProps.startDateTime;
});
```
