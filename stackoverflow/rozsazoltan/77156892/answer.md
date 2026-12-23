# Stack Overflow Question 77156892 — Answers

- Question ID: 77156892
- Question title: How to reload the same route in vue 3 (vue-router 4)
- Question URL: https://stackoverflow.com/questions/77156892/how-to-reload-the-same-route-in-vue-3-vue-router-4
- Question author: Ivan_OFF
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79264277
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77156892/how-to-reload-the-same-route-in-vue-3-vue-router-4/79264277#79264277
- Question author: Ivan_OFF

### Answer Markdown

### Use [`history.pushState`](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState) or [`history.replaceState`](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState) (with more caution)

If you modify the history natively, Vue Router won't be notified, and it won't issue the appropriate instructions for DOM updates. If you use [`history.pushState`](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState), a new entry will be added to the history; if you use [`history.replaceState`](https://developer.mozilla.org/en-US/docs/Web/API/History/replaceState), only the browser's header will be updated.

```js
const removeQueryParamsWithoutReload = () => {
  const { href } = this.$router.resolve(route);

  // pushState: without reload, adds a new entry to the history
  // replaceState: without reload, updates the history without adding a new entry
  history.replaceState(
    {}, 
    null, 
    href, // Without query object
  );
};

const removeSpecificQueryParamWithoutReload = (paramToRemove) => {
  const { href, route } = this.$router.resolve(route);

  const currentQuery = { ...route.query };
  delete currentQuery[paramToRemove]; // Delete a specific parameter
  const newQuery = Object.keys(currentQuery).length
    ? '?' + new URLSearchParams(currentQuery).toString()
    : '';

  // pushState: without reload, adds a new entry to the history
  // replaceState: without reload, updates the history without adding a new entry
  history.replaceState(
    {}, 
    null, 
    href + newQuery,
  );
};
```

**IMPORTANT NOTE:** Vue Router is not notified of the URL change, so the information it provides will remain outdated until the next page reload. From the questioner's perspective, this isn't necessarily bad, as the query parameters will disappear, and everything else should remain intact. However, regardless of this, you can no longer rely on the data from Vue Router.

* [Change a query parameter by `history.pushState`](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState#change_a_query_parameter)


### Use [`router.replace`](https://router.vuejs.org/guide/essentials/navigation.html#Replace-current-location)

> It acts like [`router.push`](https://router.vuejs.org/guide/essentials/navigation.html#Navigate-to-a-different-location), the only difference is that it navigates without pushing a new history entry, as its name suggests - it replaces the current entry.
> 
> #### Declarative
> 
> ```html
> <router-link :to="..." replace>
> ```
> 
> #### Programmatic
> 
> ```js
> router.replace(...)
> ```
> 
> It's also possible to directly add a property [`replace: true`](https://router.vuejs.org/guide/essentials/navigation.html#Replace-current-location) to the to argument that is passed to [`router.push`](https://router.vuejs.org/guide/essentials/navigation.html#Navigate-to-a-different-location):
> 
> ```js
> router.push({ path: '/home', replace: true }) // equivalent to
> router.replace({ path: '/home' })
> ```

With the following functions, you will be able to remove the entire `queryParams` or a part of it without reloading the entire page:

```js
const removeQueryParams = () => {
  router.replace({
    path: router.currentRoute.value.path,
    query: {}, // Empty query object
  });
};

const removeSpecificQueryParam = () => {
  const currentQuery = { ...router.currentRoute.value.query };
  delete currentQuery.someParam; // Delete a specific parameter

  router.replace({
    path: router.currentRoute.value.path,
    query: currentQuery,
  });
};
```

* [Replace current location](https://router.vuejs.org/guide/essentials/navigation.html#Replace-current-location) - Vue Router Docs

### [`force: boolean`](https://router.vuejs.org/api/interfaces/RouteLocationOptions.html#force) (will be deprecated?)

There used to be an undocumented force boolean variable that allowed you to enforce the desired behavior. However, based on reports, it is either planned for deprecation or has already been removed.

* [vuejs/router #1257: mention of an undocumented variable](https://github.com/vuejs/router/issues/1257#issuecomment-1048091746) - GitHub
* [vuejs/router #1257: will be deprecated in the future](https://github.com/vuejs/router/issues/1257#issuecomment-1048097494) - GitHub
* [`force?` property](https://router.vuejs.org/api/interfaces/RouteLocationOptions.html#force) - Vue Router API Docs
