# Stack Overflow Question 78181069

- Question ID: 78181069
- Title: Assign a method to a var?
- URL: https://stackoverflow.com/questions/78181069/assign-a-method-to-a-var
- Question author: panthro
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I set an event listener when my nav is shown in `show`, this is via `onClickOutside` from `VueUse`.

I assign the returned method from `onClickOutside` to a var, calling this later turns off the event listener.

My question is, how can I assign the click handler in `show` and unassign in `hide`?

Do I need to set the `unsubscribe` var somewhere else?

```
async function show() {
    active.value = true;
    unsubscribe = onClickOutside(menu, () => {
        if (active.value) {
            hide();
        }
    });

    await nextTick();
    activate();
}

function hide() {
    unsubscribe();
    active.value = false;
    deactivate();
}
```
