# Stack Overflow Question 78181069 — Answers

- Question ID: 78181069
- Question title: Assign a method to a var?
- Question URL: https://stackoverflow.com/questions/78181069/assign-a-method-to-a-var
- Question author: panthro
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78181287
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78181069/assign-a-method-to-a-var/78181287#78181287
- Question author: panthro

### Answer Markdown

Examining the [source code](https://github.com/vueuse/vueuse/blob/main/packages/core/onClickOutside/index.ts) there is a `cleanup` array in the `onClickOutside` composable. A function called `stop` runs on each element of the array and stops the events. This is returned by the system when the student is created. So to stop you simply call the function.

It is clear from the source code that the return type of the `stop` function is `void`, that is, it returns nothing. Therefore, the `unsubscribe` variable remains an option to call the `stop` function again, which is now meaningless.

You didn't share the full source code, so if it's within the scope of a function, it's understandable. However, if `unsubscribe` is a variable that exists for the lifetime of the application, I'd set it back to `undefined` for clarity.

And this way, if `unsubscribe` is not `undefined`, I wouldn't redeclare the `onClickOutside` call to avoid duplicates.

```js
let unsubscribe;

async function show() {
    active.value = true;

    // avoid duplicated invocation by using ??= (so if it's not undefined, the variable assignment won't be overwritten)
    unsubscribe ??= onClickOutside(menu, () => {
        if (active.value) {
            hide();
        }
    });

    await nextTick();
    activate();
}

function hide() {
    if (unsubscribe) unsubscribe();

    // set it to undefined so that we know next time that it no longer exists
    unsubscribe = undefined;

    active.value = false;
    deactivate();
}
```
