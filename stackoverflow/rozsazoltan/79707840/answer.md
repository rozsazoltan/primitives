# Stack Overflow Question 79707840 — Answers

- Question ID: 79707840
- Question title: VueJs emit event to parent template
- Question URL: https://stackoverflow.com/questions/79707840/vuejs-emit-event-to-parent-template
- Question author: Ohranj
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79707852
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79707840/vuejs-emit-event-to-parent-template/79707852#79707852
- Question author: Ohranj

### Answer Markdown

In general, it's considered bad practice for a Layout to listen to emitted events, as this can lead to inconsistent behavior later on - for example, if you use the Layout with a component that forgets or intentionally doesn't emit the required event.

From what I see, you want to pass data from the `Page` to the `GuestLayout` in order to display a toast message. In your structure, the `Page` is **not a direct child** of `GuestLayout` (since it's rendered via a slot), so `this.$emit('receive')` won't work. Again, having a Layout depend on emitted events is generally a poor practice, because it introduces tight coupling and makes reuse less predictable.

A more common pattern for triggering toast messages is to provide globally available helper functions that trigger the toast component placed inside the Layout. However, that goes beyond the scope of your current question.

Some of example for Toast working with external package:
* https://github.com/smastrom/notivue
* https://primevue.org/toast
