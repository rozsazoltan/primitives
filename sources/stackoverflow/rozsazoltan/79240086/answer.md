# Stack Overflow Question 79240086 — Answers

- Question ID: 79240086
- Question title: How to generate a combined type from the values of a dictionary?
- Question URL: https://stackoverflow.com/questions/79240086/how-to-generate-a-combined-type-from-the-values-of-a-dictionary
- Question author: zugzwang
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79240108
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79240086/how-to-generate-a-combined-type-from-the-values-of-a-dictionary/79240108#79240108
- Question author: zugzwang

### Answer Markdown

Note: The original question was missing the `as const` in addition to the `keyof`.

<hr>

For the values, retrieve the keys with `keyof` and pass them back to the object. And use `as const` to get specific types like "Foo" and "Bar" instead of the generic string type.

* [What does the "as const" mean in TypeScript and what is its use case?](https://stackoverflow.com/a/66993654/15167500) - StackOverflow answer
* [`keyof` type operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html) - TypeScript Docs

```
const myDict = {
  a: "Foo",
  b: "Bar",
} as const

// typeof myDict --> { "a": "Foo", "b": "Bar" }
// keyof typeof myDict --> "a" | "b"
type MyType = typeof myDict[keyof typeof myDict] // "Foo" | "Bar"
```

Without `as const` just return generic types:

```
const myDict = {
  a: "Foo", // string
  b: 123, // number
}

// typeof myDict --> { "a": string, "b": number }
// keyof typeof myDict --> "a" | "b"
type MyType = typeof myDict[keyof typeof myDict] // string | number
```

And now that the logic is clear, you can simplify it so you don't have to write `typeof myDict` twice. To do this, follow [Alexander Nenashev's answer](https://stackoverflow.com/a/79240123/15167500):

```
const myDict = {
  a: "Foo",
  b: "Bar",
} as const

// T will be typeof myDict --> { "a": "Foo", "b": "Bar" }
// keyof T will be keyof typeof myDict --> "a" | "b"
type Values<T extends object> = T[keyof T]
type MyType = Values<typeof myDict> // "Foo" | "Bar"
```

* [In TypeScript, what does `<T>` mean?](https://stackoverflow.com/a/49622066/15167500) - StackOverflow answer

Related

* [Utility type for T[keyof T] or new keyword valueof](https://github.com/microsoft/TypeScript/issues/37642) - GitHub: microsoft/typescript #37642
* [Add KeyOf and ValueOf definitions to built-in lib](https://github.com/microsoft/TypeScript/issues/31438) - GitHub: microsoft/typescript #31438
* [Is there a `valueof` similar to `keyof` in TypeScript?](https://stackoverflow.com/a/49286056/15167500) - StackOverflow
