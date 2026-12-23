# Stack Overflow Question 76052022 — Answers

- Question ID: 76052022
- Question title: Problem with ionic/vue router animation bleeds
- Question URL: https://stackoverflow.com/questions/76052022/problem-with-ionic-vue-router-animation-bleeds
- Question author: baimyrza beishenaliev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76063144
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76052022/problem-with-ionic-vue-router-animation-bleeds/76063144#76063144
- Question author: baimyrza beishenaliev

### Answer Markdown

**IMPORTANT**: In my response, I am not familiar with the source code shown in the picture, so I can only assume that the intended purpose is to display a PIN pad (`FeatureAuthByPinCode`) in the foreground, while the content visible in the background is the previous route's content (`TabsPage`) that should not be displayed anymore.
<hr>

### Vue-Router: `replace()`

- not send a new request
- just replaces the current content with the next
- no record of it is made in the browser history
- back button loses its function (that would be the goal if you use replace)
- possible that due to caching, the content of the previous page remains visible (this is not the fault of the page, but of the browser)

### Vue-Router: `push()`

- new entry is added to the browser history
- definitely does not interfere with the cache
- can use back button

### Vue-Router: How to can disable current page cache on browser?

Use `inhibitCache: true` in meta.

This can be helpful in cases where the page's content needs to be updated frequently without relying on the browser's cache. (maybe with `replace()` using)

```js
const routes = [
  // ...
  {
    path: '/about',
    component: ExampleAbout,
    meta: {
      // disable cache on about route
      inhibitCache: true
    }
  },
  // ...
]
```
