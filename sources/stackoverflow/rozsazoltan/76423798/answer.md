# Stack Overflow Question 76423798 — Answers

- Question ID: 76423798
- Question title: How to do multiple nested route with Vue3?
- Question URL: https://stackoverflow.com/questions/76423798/how-to-do-multiple-nested-route-with-vue3
- Question author: Elnaz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76423896
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76423798/how-to-do-multiple-nested-route-with-vue3/76423896#76423896
- Question author: Elnaz

### Answer Markdown

If you want to add a variable number of elements that are not predetermined in advance, append an asterisk (*) to the end of the variable name. In that case, the value of the variable will be an array containing each invoked element, delimited by the slash (/) character.

```js
window.router = new VueRouter({
routes: [
...
{
    path: '/folder',
    component: require('./components/folder.vue'),
    children: [
        {
            path: '/folder/:folderName*', // add * ends of variable name
            name: 'innerFolder'
            component: require('./components/folder.vue')
        },
}
```

If path example: **`http://example.com/folder/f1/f1-1/f1-1-1`**,<br>
value of folderName:
```json
[
  "f1",
  "f1-1",
  "f1-1-1"
]
```

Another example: **`http://example.com/folder/testfolder/sub-testfolder/sub-subtestfolder/images/profile.jpg`**,<br>
value of folderName:
```json
[
  "testfolder",
  "sub-testfolder",
  "sub-subtestfolder",
  "images",
  "profile.jpg"
]
```

This way, you can easily determine if a file was invoked instead of a folder because the last element of the array will contain at least one dot (.)

[Repeatable route with Vue-Router](https://router.vuejs.org/guide/essentials/route-matching-syntax.html#repeatable-params)
