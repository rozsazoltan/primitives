# Stack Overflow Question 76975339 — Answers

- Question ID: 76975339
- Question title: Vue 3 - Testing ref's focus() method
- Question URL: https://stackoverflow.com/questions/76975339/vue-3-testing-refs-focus-method
- Question author: Gideon Oduro
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76975692
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76975339/vue-3-testing-refs-focus-method/76975692#76975692
- Question author: Gideon Oduro

### Answer Markdown

[Github Issue for enzyme.js (react) `document.activeElement`](https://github.com/enzymejs/enzyme/issues/2337#issuecomment-586583502)

Here we are discussing the same JavaScript issue, regardless of the framework and package.

The `wrapper` needs to be attached to the document body.

```js
const wrapper = mount(App, { attachTo: document.body });
```

- [Vitest Playground](https://stackblitz.com/edit/vitest-dev-vitest-k6qe9c?file=test%2Fsuite.test.ts)
- [Vitest Playground Result](https://i.sstatic.net/uNqOM.png)

If you comment out the line `myInputRef.value.focus()`, you will clearly see that the default value of `activeElement` is the body, due to the `attachTo` parameter.
