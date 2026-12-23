# Stack Overflow Question 79240086

- Question ID: 79240086
- Title: How to generate a combined type from the values of a dictionary?
- URL: https://stackoverflow.com/questions/79240086/how-to-generate-a-combined-type-from-the-values-of-a-dictionary
- Question author: zugzwang
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Let's say I have

```
const myDict = {
  a: "Foo",
  b: "Bar"
} as const;
```

I would like to obtain the type `type MyType = "Foo" | "Bar"` given `myDict`.

I know this is possible when instead of `myDict` I have a list:

```
const myList = ["Foo", "Bar"];

// Yay!
type MyType = typeof myList[number]
```

but no idea how to make this out of the dict values without looping through the dictionary and creating such a list.
