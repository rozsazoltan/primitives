# Stack Overflow Question 79405182

- Question ID: 79405182
- Title: How to define a return type that takes a Record, and returns a Record with the same properties, but with transformed value types
- URL: https://stackoverflow.com/questions/79405182/how-to-define-a-return-type-that-takes-a-record-and-returns-a-record-with-the-s
- Question author: Vincent
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a function in which I transform an object's values, somewhat like this:

```lang-typescript
type InputValue = number | boolean;
type TransformValue<IV extends InputValue> = IV extends number ? "num" : "bool";

const transformObject = <
  Input extends Record<string, InputValue>,
  Key extends keyof Input,
>(
  input: Input,
): Record<K, TransformValue<Input[Key]>> {
  /* ... */
}
```

except that I would like to be able to encode in the type _which_ property has what type of value.

So for example, if I have an object:

```lang-typescript
const inputObject: {
  keyA: number;
  keyB: boolean;
} = /* ... */;
```

I'd like the return type to be:

```lang-typescript
{
  keyA: "num";
  keyB: "bool";
}
```

instead of the current `Record<"keyA" | "keyB", "num" | "bool">`. Is that possible?
