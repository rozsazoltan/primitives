# Stack Overflow Question 78291100

- Question ID: 78291100
- Title: How to get the object of the currently selected option in a dropdown list when using Vue.js 3?
- URL: https://stackoverflow.com/questions/78291100/how-to-get-the-object-of-the-currently-selected-option-in-a-dropdown-list-when-u
- Question author: mrjayviper
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How to get the object of the currently selected option in a dropdown list when using Vue.js 3?

I think it might be best explained with an example:

> ```html
> <li v-for="todo in filteredTodos" :key="todo.id">
>   <input type="checkbox" v-model="todo.done">
>   <span :class="{ done: todo.done }">{{ todo.text }}</span>
>   <button @click="removeTodo(todo)">X</button>
> </li>
> ```
> Source: https://vuejs.org/tutorial/#step-8

From what I can see, the entire TODO object is passed to the `removeTodo` function (entire meaning the attributes of the currently selected li item).

**I'm wondering if the same can be done using `@change` (for a dropdown list).**

I've searched around (using `event.target.value` and the `defineModel` macro), and the best I can do is pass the currently selected value (not the entire TODO object) to the` onChange` function.
