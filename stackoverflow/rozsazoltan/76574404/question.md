# Stack Overflow Question 76574404

- Question ID: 76574404
- Title: Vuejs 3 query value in Json Object based on key
- URL: https://stackoverflow.com/questions/76574404/vuejs-3-query-value-in-json-object-based-on-key
- Question author: user2239318
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm pretty new to Vuejs and need to access 'label' from 'id' reference.

```js
const wizard_steps = ref([
  { id: 1, label: "step 1" },
  { id: 2, label: "step 2" },
  { id: 3, label: "step 3" }
])
const currentstep = ref([Number])
```

If `currentstep === 2` I would like to access "step 2" data, I've tried with:
```
wizard_steps.filter(id=2).label
```
