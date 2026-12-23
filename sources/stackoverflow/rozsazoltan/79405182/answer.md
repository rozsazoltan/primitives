# Stack Overflow Question 79405182 — Answers

- Question ID: 79405182
- Question title: How to define a return type that takes a Record, and returns a Record with the same properties, but with transformed value types
- Question URL: https://stackoverflow.com/questions/79405182/how-to-define-a-return-type-that-takes-a-record-and-returns-a-record-with-the-s
- Question author: Vincent
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79405190
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79405182/how-to-define-a-return-type-that-takes-a-record-and-returns-a-record-with-the-s/79405190#79405190
- Question author: Vincent

### Answer Markdown

So, the `transformObject` function returns `"num"` or `"bool"` as the value for each key in the given object. You can achieve this as follows:

```js
{ [Key in keyof Input]: TransformValue<Input[Key]> }
```

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.7.3#code/C4TwDgpgBAkgdmArsAagQwDaOgXinRAWwCMIAnKAHymIHtaMI04BuAWAChRIoAVM5gGcAZrTKF0WCAB4YKKBAAewCHAAmg2AmSTsAPih45C5ao34ipCgH4oAIgKE7UAFz26DO+w6cAxrThBYChgAUDRcQB5YgArCF9gvFltYKUVdU0AJXixNWkgsgBLOABzABotJFRMfT0ACk4oKGKqt3gqzgBKNwBvKABtAGkIEGa4KABrEdphSuQAXTd+IQiJGpl25CGR+YMAX0MDHsaof0DgsghBRAxgN2ZRvB697yaIqDqzoMmRsbGqzpQY4cJpNS7XW79KYgeaGELgCAzf5baGwnDo+yOKzOWwOIjONx2DwYLwnPYnS7ARBkcbgm7AbwvTicAD0LL4V2CvjQgggfgC3xayGicQScOBTWhAEE3AAWABMZRO0IAQm5QtglRwmRw2UCfiAZRYSOQWAa1TR6IxmGaDgBaO1HA1GvFOM2qwnErxQckcL7BUIrMSECBqOGB8LBkXxYB1IXAaMJTreIA)

```js
type InputValue = number | boolean;
type TransformValue<IV extends InputValue> = IV extends number ? "num" : "bool";

const transformObject = <Input extends Record<string, InputValue>>(
  input: Input
): { [Key in keyof Input]: TransformValue<Input[Key]> } => {
  const result: any = {};
  for (const key in input) {
    result[key] = typeof input[key] === "number" ? "num" : "bool";
  }
  return result;
};

// Test case
const inputObject = {
  keyA: 42,
  keyB: true,
};
// { keyA: number; keyB: boolean; } --> { keyA: "num"; keyB: "bool"; }
const transformed = transformObject(inputObject);
```
