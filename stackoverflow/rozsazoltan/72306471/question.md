# Stack Overflow Question 72306471

- Question ID: 72306471
- Title: How to manually stop a watcher?
- URL: https://stackoverflow.com/questions/72306471/how-to-manually-stop-a-watcher
- Question author: Artur Müller Romanov
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need to stop `watch()` but the [docs][1] don't really explain how to do that.

This watcher runs until the loop is finished (1000 seconds):

    const state = reactive({
        val: 0
    })
    
    watch(() => state.val, () => {
        console.log(state.val)
    })
    
    for (let i = 1; i < 1000; i++) {
        setTimeout(function timer() {
            state.val = state.val + 1
        }, i * 1000);
    }

How do I stop the watcher after running once? Using `watchEffect` is not an option because for my use case the watcher needs to run several times before stopped, which is not described in this simplified example. From my understanding `watchEffect` runs only once (after initiation).

  [1]: https://vuejs.org/guide/essentials/watchers.html#stopping-a-watcher
