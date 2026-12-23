# Stack Overflow Question 78193313 — Answers

- Question ID: 78193313
- Question title: Can't access specific object value of array of objects in Vue 3 deep watcher
- Question URL: https://stackoverflow.com/questions/78193313/cant-access-specific-object-value-of-array-of-objects-in-vue-3-deep-watcher
- Question author: Ludwig Loth
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78193516
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78193313/cant-access-specific-object-value-of-array-of-objects-in-vue-3-deep-watcher/78193516#78193516
- Question author: Ludwig Loth

### Answer Markdown

If `val[0]` does not exist, accessing `undefined.data` will result in exactly the same type error.

```js
watch(listCollection, (val) => {
  console.log(val) // will always have a value

  // check if what you want to print exists
  if (val[0] && val[0].data) {
    console.log(val[0].data);
  }

  // or in another way (if val is always guaranteed to be an array, then you only need to check if the specific element exists)
  console.log(val[1]?.data);

  console.log(val[1]?.data ?? 'val[1] not object');
}, { deep: true });
```

- [Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining) - MDN Docs
