# Stack Overflow Question 78376429 — Answers

- Question ID: 78376429
- Question title: error TS2322: Type 'string | string[]' is not assignable to type 'string'
- Question URL: https://stackoverflow.com/questions/78376429/error-ts2322-type-string-string-is-not-assignable-to-type-string
- Question author: awais nawaz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78376688
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78376429/error-ts2322-type-string-string-is-not-assignable-to-type-string/78376688#78376688
- Question author: awais nawaz

### Answer Markdown

Type checking must be performed to determine whether our variable is of type `string or string[]`. Once we're certain it's a `string` with `typeof this.info === 'string'`, we can then pass its value to another variable that accepts ONLY strings.

@NarenMurali already mentioned it [in answer](https://stackoverflow.com/a/78376533/15167500), but I think he overthought the example and didn't focus on the essence, so I'm leaving this here:

```typescript
let message: string | string[] = 'Example'
let result: string = ''

if (typeof message === 'string') {
  // the 'message' variable is a string, so I can pass it as a string
  result = message // it safely receives a string
}
else {
  // the 'message' variable is not a string, so I concatenated the elements of the array into a string
  result = message.split(' ') // message is definitely an array, so split() will work
}
```
