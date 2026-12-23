# Stack Overflow Question 79404832 — Answers

- Question ID: 79404832
- Question title: Why TypeScript complains on concatonation of string | number types with (+)
- Question URL: https://stackoverflow.com/questions/79404832/why-typescript-complains-on-concatonation-of-string-number-types-with
- Question author: Md. A. Apu
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79404861
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79404832/why-typescript-complains-on-concatonation-of-string-number-types-with/79404861#79404861
- Question author: Md. A. Apu

### Answer Markdown

If `T` can be `string | number`, then it is possible that `a: string` and `b: number`, or vice versa. TypeScript requires that you only add values of the same type, so you need to handle the merging of different types.

* [Function Overloads](https://www.typescriptlang.org/docs/handbook/2/functions.html#writing-good-overloads) - TypeScript Docs

The function declaration needs to be split into 3 cases.

* In the first case, it receives `two strings`, and the result will be a `string`. (Actually, the first case is optional; I only wrote it for the sake of clarity. Since the third case, where the result of `string | number` is a `string`, covers this as well.)
* In the second case, it receives `two numbers`, and the result will be a `number`.
* The third case is your original case, BUT here the result will be a `string` instead of `string | number`.

### Arrow Function Syntax

* [TypeScript overload arrow functions](https://stackoverflow.com/a/53143568/15167500) - StackOverflow

If you accept both values of the same type and also a mix of `string | number`. In the case of the mix, we know that we should expect a `string` result.

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.7.3#code/C4TwDgpgBAggJnKBeKBvAsAKClA9LqASQDMoAjAe2AAsoBDegO0TPoCdoBnYNgS0YDmnADRQOwAK5tG9KNz6CsOABR0AXHJ78BoshvnaAlPq2CA3ErwES5KrQZ1m5dtEYSAtmQhsRYiJOlZN09vS1UNYK82XQiPKOMoSO8LbCsiUgpGaF5OWQNBJkQaaDtvKByguO9RcSkZBnyBMPVNBQEoAB9EqujyEzbO7pC2BMaUgF8UrABjTO56BA14RBRwphAY9YTHEGQAPjRLfHTbGllHFhchqN9awOK5D3pchiS2S15SZVBIClIGJCAqAAcjewKgADIIVAfhA-s5AShQT1gYZDqkcHd6lAANTkFI4caWI7WUgQXjFNiyChU1gVBqmHR+AIyB6zRjTOjACCMLm8TLPPKMyxYqCqAB0wAoAGVGco0XiyJKZXLDIYJlNMMcACoQeaczh6mZzYB+TgSAA2wAAjMgFnBlNbRAAmdVpADMYrehmNjHmHHNVuddroCGUwLowNEwLIqLMaQARHQyAmxY0fZh2f69ZbgJ6UKGHRGo1BrW7jknranlOnfdnA8AACwhsNOkGx8sEBPWlNpxkZrDHACibDYNKgBqNmZNZtzAFYWw6sgB3KAAES5EHl0Y78eO3jHVO+nGdAHYAGwATgzQA)

```js
type Add = {
  // If both a and b are strings, return a string
  (a: string, b: string): string;
  // If both a and b are numbers, return a number
  (a: number, b: number): number;
  // If one is a string and the other is a number, return a string
  (a: string | number, b: string | number): string;
};

const add: Add = (a: any, b: any) => {
  // If both a and b are numbers, return the sum as a number
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  
  // If either a or b is a string, return the concatenation as a string
  return (a.toString() + b.toString());
};

// Test cases
const result1 = add(1, 2); // 3 (number)
const result2 = add('a', 'b'); // "ab" (string)
const result3 = add('a', 1); // "a1" (string)
const result4 = add(1, 'b'); // "1b" (string)

// Error cases
const result5 = add(new Date(), 'b'); // error (ts2769)
```

If you specifically accept only `a` and `b` of the same type:

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.7.3#code/C4TwDgpgBAggJnKBeKBvAsAKClA9LqASQDMoAjAe2AAsoBDegO0TPoCdoBnYNgS0YDmnADRQOwAK5tG9KNz6CsOABR0AXHJ78BoshvnaAlPq2CA3ErwES5KrQZ1m5dtEYSAtmQhsRYiJOlZN09vS1UNYK82XQiPKOMoSO8LTABfFKwAYwpGbnoEDXhEFHCmEBiyhMcQZAA+NEt8IlJKGllHFhdEuO9fcSkZGi4Pek4gnrZLXlJlUEgKUgYkZagAciS2VagAMm2oOYgF52WUdYnVwwbsHD8AmQYAanIUnFTLRutSCF4htlkKP6sXhjBgGQSifqBIZQbKMTJ0YAQRgI3g5UayMECSyQmSqAB0wAoAGVTAJlJcnmQCcTSeTDCl0lgsE0ACoQPLwzjsrI5PIcTgSAA2wAAjMh8nBlCLRAAmelWKAAZigyg2hh5uWAfgFwpl4roCGUqzoq1EqzIFzMCoARHQyNaVZj1ZhmQQAKJsNgAmF0LmcDV89lC4DKlAGyXG01QEXypreL1-WacGUAdgAbABOZ2wwM64AAFn1hulawtsYI8e9SdTmedQA)

```js
type Add = {
  // If both a and b are strings, return a string
  (a: string, b: string): string;
  // If both a and b are numbers, return a number
  (a: number, b: number): number;
};

const add: Add = (a: any, b: any): any => {
  // If both a and b are numbers, return the sum as a number
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  
  // If either a or b is a string, return the concatenation as a string
  return (a.toString() + b.toString());
};

// Test cases
const result1 = add(1, 2); // 3 (number)
const result2 = add('a', 'b'); // "ab" (string)

// Error cases
const result3 = add('a', 1); // error (ts2769)
const result4 = add(1, 'b'); // error (ts2769)

```

### Function Declaration

* [TypeScript function overloading](https://stackoverflow.com/a/61711290/15167500)

If you accept both values of the same type and also a mix of `string | number`. In the case of the mix, we know that we should expect a `string` result.

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.7.3#code/GYVwdgxgLglg9mABAQwCaoBTIFyIM5QBOMYA5gDSIBGuBxZAlLUSaQNwCwAUKJLAinRZcYEAFsqAU0KUaiUROlN54qYU49w0eEjSYc+FmUQAfFYpnVm9UqfNrldVht7aBe4YZt2Fa2ddYfVSUA4zNfaUQAb25ERBhgRAwoAE8AB0k4ROREAF58xAByCMJCxAAycsRUjKzqPILi4NKGaNi4xEJJKBBCXUQAamoNOIBfbnaunr7EAGUjUixWofmbDCoGDXGubgB6XcQAFUkCRAhkPBPuCARTrrwQABsoAEY8wUwXygAmTcR9xAAZiSJQY11uUE6JyeUG+7w8hWQhUohSohT+AIARMgqJikk5GOCwHdoc9gbkPhhEcjEC8MQdsS88RgCaQwVwbsTIfcYQAWeFCL5FNH0xCYl64-ELdl7A4AUUIhDghDOFyuHIhUIezwArALMGBJAB3RAAEWQUEkGAYKJFbH+B2kSpVyTw3wA7AA2ACc7KAA)

```js
function add(a: string, b: string): string;
function add(a: number, b: number): number;
function add(a: string | number, b: string | number): string;
function add(a: string | number, b: string | number): string | number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }

  return String(a) + String(b);
}

// Test cases
const result1 = add(1, 2); // 3 (number)
const result2 = add('a', 'b'); // "ab" (string)
const result3 = add('a', 1); // "a1" (string)
const result4 = add(1, 'b'); // "1b" (string)

// Error cases
const result5 = add(new Date(), 'b'); // error (ts2769)
```

If you specifically accept only `a` and `b` of the same type:

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.7.3#code/GYVwdgxgLglg9mABAQwCaoBTIFyIM5QBOMYA5gDSIBGuBxZAlLUSaQNwCwAUKJLAinRZcYEAFsqAU0KUaiUROlN54qYU49w0eEjSYcKMAE9ZuZMeXmjiAN7dEiQpKghCuxAGpqGgL7duAPQBiAAqkgSIEMh44dwQCBFOeCAANlAAjIgAvIKY6ZQATAxsiEGIAMyIGApqDHEJUI7hqVAF2bkYAOTInZSdVJ3FpcEARMhUI1V0rHVcgcEAooSEcISR0bFc8WCJzWmVOXpdPZTpQ2XSK2sYUHgFAOwAbACcs9u7yWkALO1H+Yj9QYlC7LVZVW4PF6zIA)

```js
function add(a: string, b: string): string;
function add(a: number, b: number): number;
function add(a: string | number, b: string | number): string | number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }

  return String(a) + String(b);
}

// Test cases
const result1 = add(1, 2); // 3 (number)
const result2 = add('a', 'b'); // "ab" (string)

// Error cases
const result3 = add('a', 1); // error (ts2769)
const result4 = add(1, 'b'); // error (ts2769)
```
