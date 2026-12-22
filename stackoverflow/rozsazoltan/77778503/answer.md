# Stack Overflow Question 77778503 — Answers

- Question ID: 77778503
- Question title: Parameters<T> helper for overloaded functions
- Question URL: https://stackoverflow.com/questions/77778503/parameterst-helper-for-overloaded-functions
- Question author: romadomma
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77778702
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77778503/parameterst-helper-for-overloaded-functions/77778702#77778702
- Question author: romadomma

### Answer Markdown

I think it's unnecessary to overcomplicate it. You accept numbers and also accept strings that represent some form of a number. Let's call this type `StringNumberOrNumber`. In this way, it will work not only with accepting only numbers or only numbers represented in strings but also with a mix of both.

```ts
// Type definitions
type StringNumber = `${number}`;
type StringNumberOrNumber = StringNumber | number;

// Function that takes two StringNumberOrNumber type parameters and returns a number
function add(a: StringNumberOrNumber, b: StringNumberOrNumber): number
{
  return Number(a) + Number(b);
}

// Examples of function calls

add(1, 2); // OK
add("1", "2"); // OK
add("1", 2); // OK
add(1, "2"); // OK

// Error cases

add(null, 2); // error (a)
add(1, null); // error (b)

add("a", 2); // error (a)
add(1, "b"); // error (b)

add("1a", 2); // error(a)
add(1, "2b"); // error(b)
```

[TypeScript interpreter marking errors on a photo](https://i.sstatic.net/SI0Cx.png)

If you want to work exclusively with integers, use the [`bigint`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-2.html#bigint) type instead of [`number`](https://www.typescriptlang.org/docs/handbook/basic-types.html#number).

```ts
// Type definitions
type StringInteger = `${bigint}`;
type StringIntegerOrInteger = StringInteger | bigint;
```

### More information

- [Data Types: BigInt vs Number](https://stackoverflow.com/a/61583179/15167500) - StackOverflow Answer
- [TypeScript 4.8 will allow converting string literal types<br>to other types like `number`, `bigint` or `boolean`](https://stackoverflow.com/a/72669967/15167500) - StackOverflow Answer
- [TypeScript 4.8 - More specific inference<br>for constrained 'infer' types in template literal types](https://github.com/microsoft/TypeScript/pull/48094) - GitHub
