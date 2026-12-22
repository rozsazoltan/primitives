# Stack Overflow Question 79441483 — Answers

- Question ID: 79441483
- Question title: What's the difference between a type and a type declaration?
- Question URL: https://stackoverflow.com/questions/79441483/whats-the-difference-between-a-type-and-a-type-declaration
- Question author: Redgard
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79441494
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79441483/whats-the-difference-between-a-type-and-a-type-declaration/79441494#79441494
- Question author: Redgard

### Answer Markdown

It can only return the `false` value, but the value itself still belongs to the `bool` type.

> Singleton types are those which **allow only one _value_**.

* [Singleton types](https://www.php.net/manual/en/language.types.singleton.php)

So the `false` singleton type only accepts the result `bool(false)`, while for the `true` singleton type, the expected return value will only be `bool(true)`. This is especially useful when we want to tighten a inherited function that already returns a `bool` result.
