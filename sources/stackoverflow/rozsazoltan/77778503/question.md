# Stack Overflow Question 77778503

- Question ID: 77778503
- Title: Parameters<T> helper for overloaded functions
- URL: https://stackoverflow.com/questions/77778503/parameterst-helper-for-overloaded-functions
- Question author: romadomma
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

If a function has overloads, the standard TypeScript `Parameters<T>` helper returns only types for the last version's arguments. Is there a way around this limitation?

  
```typescript
type StringNumber = `${number}`;
  
function add(a: StringNumber, b: StringNumber): number
function add(a: number, b: number): number
function add<T extends (StringNumber | number)>(a: T, b: T): number
{
  return Number(a) + Number(b);
}

type AddParameters = Parameters<typeof add> // => [a: number, b: number]

const addParams: AddParameters = ['1', '3']; // Error
```

**upd**

There were suggestions to abandon Paremetrs<T> and describe types manually. But if the overloaded function is in a separate package, it will lead to code duplication. Is there any way to modify 

```typescript
type Parameters<T extends (...args: any) => any> = T extends (...args: infer P) => any ? P : never;

```
to include all overloads?

For example, I would like to write a wrapper for a function that has overloads. 

```typescript
import { originFn } from 'another-library';

function wrapperFn(...args: Parametrs<typeof originFn>) {
  return originFn(...args);
}
```

But I don't want to describe all the overloads manually.
