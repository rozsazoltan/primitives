# Stack Overflow Question 78913433 — Answers

- Question ID: 78913433
- Question title: Explicit `this: <type>` in TypeScript functions
- Question URL: https://stackoverflow.com/questions/78913433/explicit-this-type-in-typescript-functions
- Question author: Serg
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78913467
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78913433/explicit-this-type-in-typescript-functions/78913467#78913467
- Question author: Serg

### Answer Markdown

By using [`bind`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind), you can ensure that this is indeed the correct User instance during the execution of the filter function.

```ts
type User = {
  id: number;
  admin: boolean;
}

interface DB {
  filterUsers(filter: (this: User) => boolean): User[];
}

const users: User[] = [
  { id: 1, admin: true },
  { id: 2, admin: false },
];

const db: DB = {
  filterUsers(filter: (this: User) => boolean) {
    // need to manually bind the `this` context to each user
    return users.filter(user => filter.bind(user)());
  }
};

const admins = db.filterUsers(function (this: User) {
  return this.admin;
});

console.log(admins);
```

> It might look like you have no control over the value of `this` because its value is set automatically, but that is actually not the case.
>
> Every function has the method `.bind`, which returns a new function with `this` bound to a value. The function has exactly the same behavior as the one you called `.bind` on, only that `this` was set by you. No matter how or when that function is called, `this` will always refer to the passed value.
>
> Source: [How to access the correct `this` inside a callback](https://stackoverflow.com/a/20279485/15167500)<br>
> [Felix Kling](https://stackoverflow.com/a/20279485/15167500)
