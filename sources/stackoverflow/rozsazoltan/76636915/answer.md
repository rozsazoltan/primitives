# Stack Overflow Question 76636915 — Answers

- Question ID: 76636915
- Question title: Custom props validate in typescript
- Question URL: https://stackoverflow.com/questions/76636915/custom-props-validate-in-typescript
- Question author: Vytalyi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76637354
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76636915/custom-props-validate-in-typescript/76637354#76637354
- Question author: Vytalyi

### Answer Markdown

In the provided code snippet, you are not referencing the argument. The argument needs to be named, for example, as `T`. Then, the type of the `data` can be `T`, and the type of `view` can be `ViewFn<T>`.

From there, TypeScript will handle the rest, as it can infer the connection between the `data` argument of the function received in the `view` parameter and the `data` object of the `createView` function.

```js
type ViewFn<T> = (data?: T) => () => string;
```
```js
function createView<T>(view: ViewFn<T>, data?: T): boolean {
  return true;
}
```

In this example, we declared a [generic type](https://www.typescriptlang.org/docs/handbook/2/generics.html) `T` in the `createView` function, and then stated that the attribute of the function received in the `view` argument matches this `T` type. Similarly, the `data` argument also matches the `T` type. Therefore, the `data` argument of the `ViewA` function received in `view` exactly corresponds to the `data` passed to the `createView` function.

Here's the updated code with the changes:

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    type ViewFn<T> = (data?: T) => () => string; // Declare viewFn (A and B) type of arguments and return

    // Declare view: as viewFn, data as argument of view
    function createView<T>(view: ViewFn<T>, data?: T): boolean {
      return true;
    }

    function ViewA(data: { input: string }) {
      return function () {
        return 'view A';
      };
    }
    function ViewB(data: { input: boolean }) {
      return function () {
        return 'view B';
      };
    }

    // Test Cases
    createView(ViewA, { input: 'something' }); // OK
    createView(ViewA, { validate_me: 'something' }); // Error: Argument of type '{ validate_me: string; }' is not assignable to parameter of type '{ input?: string | undefined; }'.

    createView(ViewB, { input: true }); // OK
    createView(ViewB, { input: 'something' }); // Error: Argument of type '{ input: string; }' is not assignable to parameter of type '{ input?: boolean | undefined; }'.
    createView(ViewB, { validate_me: 'something' }); // Error: Argument of type '{ validate_me: string; }' is not assignable to parameter of type '{ input?: boolean | undefined; }'.

    createView((data: { input: 'something' }) => () => 'view C', { input: 'something' }); // OK

    // Updated Test Cases (not working this solution, just with updated)
    // New Test Cases
    createView(() => () => 'view C', { input: 'something' }); // OK, but need - Error: Argument of type '{ input: 'something'; }' is not assignable to parameter of type '{ input: undefined; }'.

<!-- end snippet -->

### UPDATED (need use [`extends conditional type`](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html))

The code outlined so far works perfectly when the `view` attribute of `createView()` is of object type and not undefined or null. So, when checking the `data` attribute of `createView()`, we need to ensure that the object is present. We can accomplish this by adding an [`extends`](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html) condition.

```js
type ViewFnData<T, D> = { [key in keyof D]: key extends keyof T ? T[key] : undefined }
```

Declare `data` as `D` of `createView(view, data)` as similar object than `data` as `T` of `view(data)`. If `D` has attribute what not declared in `T` then set type to `undefined`, else if exists this key then get original type from `T`.

```js
type ViewFn<T> = (data: T) => () => string; // Declare viewFn (A and B) type of arguments and return
type ViewFnData<T, D> = { [key in keyof D]: key extends keyof T ? T[key] : undefined } // Declare the type of the data object in the createView function, ensuring that the key-value pairs only include keys that exist in the T type and the values are either the corresponding values from T or undefined if the key is not present in the T type

// Declare T and D generic types (two unique types)
// where first given argument type is T and second given argument is D
// use T and D arguments to define really types what we enabled
// - view: viewFn<T>
// - data: viewFnData<T, D>
function createView<T, D>(view: ViewFn<T>, data?: ViewFnData<T, D>): boolean {
  return true;
}

// New Test Cases
createView(() => () => 'view C', { input: 'something' }); // Error: Argument of type '{ input: 'something'; }' is not assignable to parameter of type '{ input: undefined; }'.
createView(() => () => 'view C'); // OK (if createView()'s data is just optional)
```

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-js -->

    type ViewFn<T> = (data: T) => () => string; // Declare viewFn (A and B) type of arguments and return
    type ViewFnData<T, D> = { [key in keyof D]: key extends keyof T ? T[key] : undefined } // Declare the type of the data object in the createView function, ensuring that the key-value pairs only include keys that exist in the T type and the values are either the corresponding values from T or undefined if the key is not present in the T type

    // Declare view: as viewFn, data as argument of view
    function createView<T, D>(view: ViewFn<T>, data?: ViewFnData<T, D>): boolean {
      return true;
    }

    function ViewA(data: { input: string }) {
      return function () {
        return 'view A';
      };
    }
    function ViewB(data: { input: boolean }) {
      return function () {
        return 'view B';
      };
    }

    // Test Cases
    createView(ViewA, { input: 'something' }); // OK
    createView(ViewA, { validate_me: 'something' }); // Error: Argument of type '{ validate_me: string; }' is not assignable to parameter of type '{ input?: string | undefined; }'.

    createView(ViewB, { input: true }); // OK
    createView(ViewB, { input: 'something' }); // Error: Argument of type '{ input: string; }' is not assignable to parameter of type '{ input?: boolean | undefined; }'.
    createView(ViewB, { validate_me: 'something' }); // Error: Argument of type '{ validate_me: string; }' is not assignable to parameter of type '{ input?: boolean | undefined; }'.

    createView((data: { input: 'something' }) => () => 'view C', { input: 'something' }); // OK
    createView(() => () => 'view C', { input: 'something' }); // Error: Argument of type '{ input: 'something'; }' is not assignable to parameter of type '{ input: undefined; }'.
    createView(() => () => 'view C'); // OK (if createView()'s data is just optional)

<!-- end snippet -->
