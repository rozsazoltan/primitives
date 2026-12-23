# Stack Overflow Question 79036276 — Answers

- Question ID: 79036276
- Question title: How to parameterize a generic function parameter?
- Question URL: https://stackoverflow.com/questions/79036276/how-to-parameterize-a-generic-function-parameter
- Question author: Alexander Nenashev
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79036311
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79036276/how-to-parameterize-a-generic-function-parameter/79036311#79036311
- Question author: Alexander Nenashev

### Answer Markdown

Instead of using `Foo['func']`, use `Foo.func`. The dot notation supports specifying a generic type, whereas the bracket notation does not.

```lang-ts
type p = Parameters<typeof Foo.func<Child>>[0]
```
