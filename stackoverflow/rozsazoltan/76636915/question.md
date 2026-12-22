# Stack Overflow Question 76636915

- Question ID: 76636915
- Title: Custom props validate in typescript
- URL: https://stackoverflow.com/questions/76636915/custom-props-validate-in-typescript
- Question author: Vytalyi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In Typescript world, I'm wondering how to add proper typing to `createView` function, so it validate arguments based on arguments of passed function?

```
type ViewFn = (...args: any) => any;
function createView(view: ViewFn, data: Object) : any {
    // how to validate data parameter
    return true;
}

// test cases

function ViewA(data: { input: string }) {
    return function() { return 'view A'; }
}
function ViewB(data: { input: boolean }) {
    return function() { return 'view B'; }
}

createView(ViewA, { input: 'some' }); // ok
createView(ViewA, { validate_me: 'some' }); // expect error

createView(ViewB, { input: true }); // ok
createView(ViewB, { input: 'some' }); // expect error
createView(ViewB, { validate_me: 'some' }); // expect error

```
