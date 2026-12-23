# Stack Overflow Question 72306471 — Answers

- Question ID: 72306471
- Question title: How to manually stop a watcher?
- Question URL: https://stackoverflow.com/questions/72306471/how-to-manually-stop-a-watcher
- Question author: Artur Müller Romanov
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79192473
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72306471/how-to-manually-stop-a-watcher/79192473#79192473
- Question author: Artur Müller Romanov

### Answer Markdown

Starting from Vue 3.5, in addition to termination, pausing is also available, as illustrated in the following documentation example:

```js
const { stop, pause, resume } = watch(() => {})

// temporarily pause the watcher
pause()

// resume later
resume()

// stop
stop()
```

* [Reactivity Core: `watch()`](https://vuejs.org/api/reactivity-core.html#watch)
