# Stack Overflow Question 79828991 — Answers

- Question ID: 79828991
- Question title: Vue/Laravel - Mail URL mismatch leads to app root
- Question URL: https://stackoverflow.com/questions/79828991/vue-laravel-mail-url-mismatch-leads-to-app-root
- Question author: Mahmoud Tarek Mahmoud
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79829001
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79828991/vue-laravel-mail-url-mismatch-leads-to-app-root/79829001#79829001
- Question author: Mahmoud Tarek Mahmoud

### Answer Markdown

[`isReady()`](https://router.vuejs.org/api/interfaces/Router.html#isReady-) should not be used to prevent the app from mounting, because mounting the app triggers the router to load (by [`app.use(router)` plugin registration](https://router.vuejs.org/guide/#Registering-the-router-plugin)). Instead, you can use it to delay the loading of the root component, like this behavior:

**App.vue**
```js
onBeforeMount(async () => {
  await router.isReady();

  // The user data is valid
  // ...
});
```

Reference:
* https://github.com/vuejs/router/discussions/2118
