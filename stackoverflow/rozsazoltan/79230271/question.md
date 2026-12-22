# Stack Overflow Question 79230271

- Question ID: 79230271
- Title: Argument type error with extended record properties
- URL: https://stackoverflow.com/questions/79230271/argument-type-error-with-extended-record-properties
- Question author: lilBunnyRabbit
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to create a generic `EventEmitter` class in TypeScript. I encountered an interesting issue when I tried to add additional events to my subclass.

Here is a simple example:

```lang-typescript
class EventEmitter<TEvents extends Record<PropertyKey, unknown>> {
    public emit<TType extends keyof TEvents>(
        type: TType,
        ...data: TEvents[TType] extends void ? [] : [data: TEvents[TType]]
    ) {
        console.log(type, data)
    }
}

class Foo<TEvents extends Record<PropertyKey, unknown>> extends EventEmitter<TEvents & {
    foo: string;
    empty: void;
}> {
    testFoo() {
        this.emit("foo", "123");
        // Error: Argument of type '["123"]' is not assignable to parameter of type 
        // '(TEvents & { foo: string; empty: void; })["foo"] extends void ? [] : [data: (TEvents & { foo: string; empty: void; })["foo"]]'.

        this.emit("empty"); // Works
    }
}

class Bar extends Foo<{ bar: number }> {
    testBar() {
        this.emit("bar", 123); // Works
        this.emit("foo", "123"); // Works
        this.emit("empty"); // Works
    }
}
```

Error:

```
Argument of type '["123"]' is not assignable to parameter of type '(TEvents & { foo: string; empty: void; })["foo"] extends void ? [] : [data: (TEvents & { foo: string; empty: void; })["foo"]]'.
```

I have tried omitting existing keys, prettify, removed void check, but nothing seems to work.

Even something like this doesn't work

```lang-typescript
interface FooEvents extends Record<PropertyKey, unknown> {
    foo: number;
}

class Foo<TEvents extends FooEvents> extends EventEmitter<TEvents> {
    testFoo() {
        this.emit("foo", 123);
        // Error: Argument of type '[123]' is not assignable to parameter of type
        // '(TEvents & { foo: number; })["foo"] extends void ? [] : [data: (TEvents & { foo: number; })["foo"]]'.
    }
}
```

Also none of the following definitions don't limit `Bar` from extending with `foo` property:

```lang-typescript
type FooEvents = {
    foo: string;
    empty: void;
}

class Foo<TEvents extends Record<PropertyKey, unknown>> extends EventEmitter<FooEvents & Omit<TEvents, keyof FooEvents>>

// or

class Foo<TEvents extends Record<Exclude<PropertyKey, keyof FooEvents>, unknown>> extends EventEmitter<FooEvent & TEvents> 

// or

class Foo<TEvents extends Omit<Record<PropertyKey, keyof FooEvents>, keyof FooEvents>, unknown> extends EventEmitter<FooEvents & FooEvents> 
```

```lang-typescript
class Bar extends Foo<{ bar: number, foo: number }> 
```

Is this even possible? Otherwise I will just have to resort to one events definition for all subclasses.
