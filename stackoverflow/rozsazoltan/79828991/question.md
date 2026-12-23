# Stack Overflow Question 79828991

- Question ID: 79828991
- Title: Vue/Laravel - Mail URL mismatch leads to app root
- URL: https://stackoverflow.com/questions/79828991/vue-laravel-mail-url-mismatch-leads-to-app-root
- Question author: Mahmoud Tarek Mahmoud
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Vue-Laravel-based environment, Mail sent to user with URL leads to a specific path on application - not app root - , on click it indeed redirects to required path - browser URL bar detects required path not app root, on redirected page by checking:

```js
router.isReady().then(() => {
  console.log('Router ready, current route:', router.currentRoute.value.fullPath);
  app.mount('#app');
});
```

It shows required path not `http:localhost:5173`.
No navigation guards or path conversion included, Required route is set and referred to valid component. 
As required path redirected, app root component displayed.

 
