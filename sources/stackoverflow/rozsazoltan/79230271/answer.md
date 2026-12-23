# Stack Overflow Question 79230271 — Answers

- Question ID: 79230271
- Question title: Argument type error with extended record properties
- Question URL: https://stackoverflow.com/questions/79230271/argument-type-error-with-extended-record-properties
- Question author: lilBunnyRabbit
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79286124
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79230271/argument-type-error-with-extended-record-properties/79286124#79286124
- Question author: lilBunnyRabbit

### Answer Markdown

Basically, the generic TEvents confuses the interpretation of Foo in Foo.testFoo. The type declaration itself seems logical. And since what you wrote seems logical, I started searching for active issues, and soon I came across open requests:

- [Support forwarding generic type in extending class #41719](https://github.com/microsoft/TypeScript/issues/41719) - GitHub (microsoft/typescript)

I worked around this issue by inserting a Facade, in which I declare the class just like you did, and then if you want to create testFoo in Foo, you can do so using the Facade. I'll show you:

```js
type EventRecord = Record<PropertyKey, unknown>;

class EventEmitter<TEvents extends EventRecord> {
  public emit<TType extends keyof TEvents>(
    type: TType,
    ...data: TEvents[TType] extends void ? [] : [data: TEvents[TType]]
  ): void {
    console.log(type, data);
  }
}

class Facade<TEvents extends EventRecord = {}> extends EventEmitter<
  TEvents & { foo: string; test: number; empty: void }
> {}

class Foo extends Facade {
  testFoo() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
  }
}

class Bar extends Facade<{ bar: boolean }> {
  testBar() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
    this.emit("bar", true);
  }
}
```

I've reworked the EventEmitter a bit into a more supported function, just out of curiosity. Now, it's clear that the code fails when using the TEvents generic in the extend-class:

```
type EventRecord = Record<PropertyKey, unknown>;

function EventEmitter<TEvents extends EventRecord>() {
  return class {
    public emit<TType extends keyof TEvents>(
      type: TType,
      ...data: TEvents[TType] extends void ? [] : [data: TEvents[TType]]
    ): void {
      console.log(type, data);
    }
  };
}

const Facade = <TEvents extends EventRecord>() => EventEmitter<
  TEvents & { foo: string; test: number; empty: void }
>();

// ERROR: Base class expressions cannot reference class type parameters.ts(2562)
//                                                     [here]
class Foo<TEvents extends EventRecord> extends Facade<TEvents & { customEvent: string }>() {
  testFoo() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
    this.emit("customEvent", "hello");
  }
}

class Bar extends Foo<{ bar: boolean }> {
  testBar() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
    this.emit("bar", true);
  }
}
```

Ultimately, similarly, if Facade is declared separately, it could work:

```
type EventRecord = Record<PropertyKey, unknown>;

function EventEmitter<TEvents extends EventRecord>() {
  return class {
    public emit<TType extends keyof TEvents>(
      type: TType,
      ...data: TEvents[TType] extends void ? [] : [data: TEvents[TType]]
    ): void {
      console.log(type, data);
    }
  };
}

const Facade = <TEvents extends EventRecord>() => EventEmitter<
  TEvents & { foo: string; test: number; empty: void }
>();

class Foo extends Facade<{ customEvent: string }>() {
  testFoo() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
    this.emit("customEvent", "hello");
  }
}

class Bar extends Facade<{ bar: boolean }>() {
  testBar() {
    this.emit("foo", "123");
    this.emit("test", 23);
    this.emit("empty");
    this.emit("bar", true);
  }
}
```

Final conclusion: Perhaps the syntax does indeed become too complicated by ensuring that TEvents is not interpreted by Foo on its own, but is interpreted if Foo is already just a sub-class. I believe that depending on the intended use case, you can lean towards a simpler, more suitable alternative for you.
