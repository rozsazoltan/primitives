# Stack Overflow Question 78913433

- Question ID: 78913433
- Title: Explicit `this: <type>` in TypeScript functions
- URL: https://stackoverflow.com/questions/78913433/explicit-this-type-in-typescript-functions
- Question author: Serg
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm reading [Declaring `this` in a Function][1] from the [TypeScript Handbook][2], and I'm confused by this example: 

> ... but there are a lot of cases where you need more control over what
> object `this` represents. The *JavaScript* specification states that you
> cannot have a parameter called `this`, and so *TypeScript* uses that
> syntax space to let you declare the type for `this` in the function
> body. 
> This pattern is common with callback-style APIs, where another object
> typically controls when your function is called.
> 
>     interface DB {
>       filterUsers(filter: (this: User) => boolean): User[];
>     }
>      
>     const db = getDB();
>     const admins = db.filterUsers(function (this: User) {
>       return this.admin;
>     });

I didn't fully get this paragraph message, in particular how `filterUsers` method should be implemented so that explicit `this: User` would work, so I decided to bring this example to a working state:
```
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

const db:DB = {
  filterUsers(filter: (this: User) => boolean) {
    return users.filter(filter);
  }
};


const admins = db.filterUsers(function (this: User) {
  return this.admin;
});

console.log(admins);
```

Obviously this example won't work, although the compiler doesn't complain. It's even more clear from the resulting JavaScript - `this` will not be `User` instance inside `function (this: User) { return this.admin; }` :

```
"use strict";
const users = [
    { id: 1, admin: true },
    { id: 2, admin: false },
];
const db = {
    filterUsers(filter) {
        return users.filter(filter);
    }
};
const admins = db.filterUsers(function () {
    return this.admin;
});
console.log(admins);
```

So, what would be the correct implementation `filterUsers` so that the idea of explicit `this: User` would work and be useful?
  

[1]: https://www.typescriptlang.org/docs/handbook/2/functions.html#declaring-this-in-a-function
  [2]: https://www.typescriptlang.org/docs/handbook/intro.html
