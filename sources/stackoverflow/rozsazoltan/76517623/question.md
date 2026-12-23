# Stack Overflow Question 76517623

- Question ID: 76517623
- Title: Vue.js 3 - instance without a component?
- URL: https://stackoverflow.com/questions/76517623/vue-js-3-instance-without-a-component
- Question author: boreg
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In Vue.js 2, it's possible to create a reactive instance without a component, like this:
```js
var vue = new Vue({
    el: '#root',
    data: { /*... */ },
    methods: { /* ... */ }
})
```

In fact, this is the basic usage pattern that Vue.js 2 documentation starts with.

I think it's a very elegant way of adding reactivity to an existing DOM element, and the created instance is easy to manipulate programmatically. Is there an equivalent in Vue.js 3?
