# Stack Overflow Question 79036276

- Question ID: 79036276
- Title: How to parameterize a generic function parameter?
- URL: https://stackoverflow.com/questions/79036276/how-to-parameterize-a-generic-function-parameter
- Question author: Alexander Nenashev
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

For example I have a generic static method in a class and want to get its parameter type given the generic argument:
```
class Model{
    id = 0;
    title = 'test';
}

class Child extends Model{
    child = true;
}

class Foo {

    static func<T extends Model>(a: Omit<T, 'id'>): number{
        return 0;
    }

}

type p = Parameters<typeof Foo['func']>[0] // how to get Child here?
```

Any way to achieve that? Any proper syntax?

[Playground][1]


  [1]: https://www.typescriptlang.org/play/?ssl=18&ssc=69&pln=1&pc=1#code/MYGwhgzhAECyD2ATApiA3gWAFDV9AlotALzQAMA3NntAC760jInQDktyEtrVWAvtmyhIMAMIALfCCLIAHhwB2iGAhTpqeYJOktaAJwCuyXgKxDwUaADF48aJjM48XMPWDQAZgYXAAPABVoOUVlOCRUAD4ACjAALmgAeQBbBgCAGjZCVgiASniFAySAI2Q9BxoaPWRaAz0Fcl4aU2xmrFoATwAHZk6WAAUwPTAk6tKIXw7u%20A9rWwBtVi8fVgBdCLmyFegAem3ocXgAdzo7AHNq6AkpInFS5AB%20IA
