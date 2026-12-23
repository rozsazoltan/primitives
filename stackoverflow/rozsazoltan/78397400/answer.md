# Stack Overflow Question 78397400 — Answers

- Question ID: 78397400
- Question title: Using typeof operator to get object value type - receiving string instead of array
- Question URL: https://stackoverflow.com/questions/78397400/using-typeof-operator-to-get-object-value-type-receiving-string-instead-of-arr
- Question author: Aniket Ingawale
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78397465
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78397400/using-typeof-operator-to-get-object-value-type-receiving-string-instead-of-arr/78397465#78397465
- Question author: Aniket Ingawale

### Answer Markdown

- When iterating over an object with a `for...in` loop, you're querying its keys.

```js
const obj = { a: "first", b: "second", c: "third" }
for (let p in obj) {
  console.log(p) // results: a, b, c (keys)
  // can get values with key
  console.log(obj[p]) // results: "first", "second", "third" (values)
}
```

- When you collect the values of an object, you get an array where the keys are already the conventional 0, 1, 2, ..., and the values are those you provided. In this case, it's evident that using `for...in` gives us the keys again.

```js
const arr = Object.values({ a: "first", b: "second", c: "third" }) // result: ["first", "second", "third"]
for (let p in arr) {
  console.log(p) // results: 0, 1, 2 (indexes)
  // can get values with key
  console.log(arr[p]) // results: "first", "second", "third" (values)
}
```

- So now we can see the difference between `for...in` and `for...of`. Using `for...of` gives us the values of the array. However, the original keys of the object are lost here. The question is whether we need them.

```js
const arr = Object.values({ a: "first", b: "second", c: "third" }) // result: ["first", "second", "third"]
for (let p of arr) {
  console.log(p) // results: "first", "second", "third" (values)
}
```

- With `for...of`, it's inherently difficult to obtain the keys. However, if you use `Object.entries()` instead of `Object.values()` to convert it into an array, the new array will contain both the keys and their values, which you can then retrieve within the `for...of` loop.

```js
const arr = Object.entries({ a: "first", b: "second", c: "third" }) // result: [[a, "first"], [b, "second"], [c, "third"]]
for (let p of arr) {
  console.log(p[0]) // results: a, b, c (keys)
  console.log(p[1]) // results: "first", "second", "third" (values)
}

// or can use destructuring assignment instead of p
for (let [key, value] of arr) {
  console.log(key) // results: a, b, c (keys)
  console.log(value) // results: "first", "second", "third" (values)
}
```

### Example with your object

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const add = "add"
    const edit = "edit"
    const required = {
      user: [add, edit],
      profile: [edit],
    }

    // 1. object with "in"
    for (let p in required) {
      console.log(p, typeof(p))
      console.log(required[p], typeof(required[p]))
    }

    // 2. array with "in" (Object.values)
    const arr = Object.values(required)
    for (let p in arr) {
      console.log(p, typeof(p))
      console.log(arr[p], typeof(arr[p]))
    }

    // 3. array with "of" (Object.values)
    for (let p of arr) {
      console.log(p, typeof(p))
    }

    // 4. array with "of" (Object.entries)
    const arr_with_keys = Object.entries(required)
    for (let p of arr_with_keys) {
      console.log(p, typeof(p)) // ["user", ["add", "edit"]]
      console.log(p[0], typeof(p[0])) // "user"
      console.log(p[1], typeof(p[1])) // ["add", "edit"]
    }
    // or can declare key and value (destructuring assignment)
    for (let [key, value] of arr_with_keys) {
      console.log(key, typeof(key))
      console.log(value, typeof(value))
    }

<!-- end snippet -->

### More information

- [`Object.keys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) - MDN Docs
- [`Object.values()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values) - MDN Docs
- [`Object.entries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) - MDN Docs
- [`for...in` loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) - MDN Docs
- [`for...of` loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) - MDN Docs
- [Destructuring assignment ---> `const [a, b] = ["first", "second"]`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment) - MDN Docs
