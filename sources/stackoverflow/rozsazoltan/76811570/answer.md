# Stack Overflow Question 76811570 — Answers

- Question ID: 76811570
- Question title: Vue list component doesn't render object attributes
- Question URL: https://stackoverflow.com/questions/76811570/vue-list-component-doesnt-render-object-attributes
- Question author: Ruben Pari
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76812673
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76811570/vue-list-component-doesnt-render-object-attributes/76812673#76812673
- Question author: Ruben Pari

### Answer Markdown

The problem is that you declared a variable named `film`. You said that the value of this variable should be all the properties of the element. One of the properties is `film`.

So, you can access the properties from the const object `film`. One of the properties is named `film`. So, in your case, extracting the `film` property would be `film.film`.<br>**This is a "logical error".**

**Generally, we name properties as `props` in about 99% of cases.**

```js
const props = defineProps({ ... });
```

In this case, I can access all the properties of the element through the const variable `props`. If I declare a property named `film`, I will access it as `props.film`.

### Solution

```js
const props = defineProps({
  film: {
    type: Object,
    required: true
  }
})
```

In this way, in the template section, you no longer need to refer explicitly to `props` since Vue automatically detects it when you want to extract a property from the props object.

In this case, within the `<script>` section, you can access the properties through the props variable.

```js
console.log(props.film)
```

In the `<template>` section, you should reference it without using the "props" keyword, similar to the "Options API". It is crucial not to declare a variable with the same name as the property in the `<script>` section! So, in this case, there should not be something like `const film = 'test'` or similar declarations...

```
{{ film }}
```

[Vue Playground](https://play.vuejs.org/#eNq1Vttu4zYQ/RVCL9kCoeU4RrIRsgXaYlukKLrBZt/qPtAiJTGmSJakbBmG/71DUjc7aYpe9sXizHA4Z2Y4hz4k32k92zYsyZJ7mxuuHbLMNfrbleS1VsahX7h1P3JRW1QYVSN0MUsHlfe8WMn7NLqCEwiO1VoQx0BC6H50T0Fxnw7W5DJxNley4OXs2SoJCA7eY5XkqtZcMPNJO66kXSUZChZvI0Ko3c9B50zDLnt9XrF884r+2bZet0oeDbPMbNkqGWyOmJK5aP749CtrYT0Ya0UbAbvfMH5mVonGY4zbvm8kBdiTfQHtQ6gjl+UX+7F1TNo+KQ/U7zyG/asEivnDG6mPcK9n18FvJY9QxZNu+D6ODTChBZRvUS6ItR9WybrEu4o7SKyzntnrFpPGKVSTFu/wohVIt3iJ9B5f3SBbZyDF7x4vlkiUWdx4CxtBAOv7ycnnZzvwLQ2n4QfnSlh8hUqisT/UfyHK3J8+2hf+2FFcolZk0eM0UBdqiwtlIFQB9UBcIv+FKqJsw/adesYpKHpMpVGNRoZBvbi/HCdHwqG+sL4pKPO+3RHgD5d5GjuF4NO0T+SpNK4no+DFoDqdQNB0M3gAhAU6xgm8CEM3GgeI0TpLe0Wczu5smDTrYj3QB3/cu98iokMPk9MMXV32kuNOsAxdfKkYeqrIzlZEbtBnRgG0v5sXw849IwY87+6Wg6pk0nhnakhNxp28Lp9MDvrKOW2zNNU8t00905VyyqaL+Ty9ns8D5DAVL/EtXsX3k6IFcRUzL0Hdjh5fDdT126Ay9EigTQ8Pr6D7n0vmP79/E29XR8lAENP78Bf80Ifrx6IfCFQI1qIdvrsJKz+ECCZGUkYxjHzPJn6RC67xWhnKDHJAl7g0ZI9v5zDQFaFqh2uYuxjnhHrGqXkRHMhoiYA1lqjC7+dIbZkpgFBxxSll8l8DEWUPZAIFwECtUWZNPhBFqD0MOxEOdNooUDMMHXCNAa6YkMDZwE9ZTwO3BRg5k86/DtOQ1XJKIwNRroH31kLlG1Qo6bAl0sYzPCFHFav5WgmKBCMU3hZsZVPCi0LyjZekMjUR0WctGhZrcAc1INJxIjixbGjHWR3gdh8CUczCdUbHcK16YquWU/z6NfgROXQCglIOWWOnsDOBn6B6coNvAAjownoJ675rHu95ymuAGnU1o7yph4z9NWkZjbsgc2k1MRDtH6UYxu4sxUi9f9PWMBjPjXW82HetDU/YLfIN19Cqk0738fzkT8L9h6chTeE/QfcaQdoEqgM1BR3cU21Hyg8iUD5lBZfs0UvvOvry3v4PRs9eew0M9Gn9zHI3EJBhfzTcMKC58Hdl5JnjGc8c/wRmY1pm)

### Is the `const props` necessary?

If you don't want to reference any of the properties within the `<script>` section, then it's not necessary.

#### (Working) Without `const props` (using only `<template>`)

```html
<!-- WORKING -->

<template>
  <div>{{ film }}</div> <!-- WORKING -->
</template>

<script setup>
defineProps({
  film: {
    type: Object,
    required: true
  }
})
</script>
```

#### (Working) With `const props` (using only `<template>`)

```html
<!-- WORKING -->

<template>
  <div>{{ film }}</div> <!-- WORKING -->
</template>

<script setup>
const props = defineProps({
  film: {
    type: Object,
    required: true
  }
})
</script>
```

However, if you want to reference them somewhere, then declaring the `const props` is needed, as it allows you to reuse the properties in the `<script>`. I recommend always declaring it as `const props` and keeping the variable name `props` reserved for this purpose, to maintain clear and organized code.

#### (Wrong) Without `const props`

```html
<!-- ERROR -->

<template>
  <div>{{ film }}</div> <!-- WORKING -->
</template>

<script setup>
defineProps({
  film: {
    type: Object,
    required: true
  }
})

console.log(film) // ERROR: film is not defined
</script>
```

#### (Working) With `const props`

```html
<!-- WORKING -->

<template>
  <div>{{ film }}</div> <!-- WORKING -->
</template>

<script setup>
const props = defineProps({
  film: {
    type: Object,
    required: true
  }
})

console.log(props.film) // WORKING
</script>
```

### More information

- [Props Declaration](https://vuejs.org/guide/components/props.html#props-declaration) - Vue Docs<br>
- [`defineProps()`](https://vuejs.org/api/sfc-script-setup.html#defineprops-defineemits) - Vue Docs
