# Stack Overflow Question 79605327 — Answers

- Question ID: 79605327
- Question title: Why I can't use Mixins with class expressions in TypeScript
- Question URL: https://stackoverflow.com/questions/79605327/why-i-cant-use-mixins-with-class-expressions-in-typescript
- Question author: Denis Kramarenko
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79605348
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79605327/why-i-cant-use-mixins-with-class-expressions-in-typescript/79605348#79605348
- Question author: Denis Kramarenko

### Answer Markdown

Your example needs an additional type declaration where you actually add the mixin to User. I named the combined type `IUser`, and the new class `UserSpeechable`:

```js
// Mixin declaration
interface SpeechMixin {
  greetings(): string;
}
const speechMixin: SpeechMixin = {
  greetings() {
    return `Hello, my name is ${(this as any).name}`;
  },
};

// Class expression
const User = class {
  constructor(public name: string) {}
};

// Apply mixin to prototype (runtime JavaScript behavior)
Object.assign(User.prototype, speechMixin);

// Return with proper TypeScript typing
interface IUser extends SpeechMixin {}
const UserSpeechable: typeof User & (new (...args: any[]) => IUser) = User as any;

const george = new UserSpeechable('George');
console.log(george.greetings()); // Works: "Hello, my name is George"
```

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.8.3#code/PTAEFkEsA9IO1AEwKYGMA2BDATpgLpAPZwCwAUPHstgGaarKgDKADsmgBZSwIDe5oUAHNs7AnCEBnABQBKAFyhJebPCEBucgF9yqYsqVtO3eItbtUXGPFABeUPzKCRYtTNkOBg0KLwBXbAQAAwAJZHR0QgAaUABbAE9QOExYxkhJUAASXmk8DnTQTAzMOHjZADpk1K0gzSdQLSjtOvIQUABhLEkM5GgWUW6iUjI9OAMAVUlqO1AMIozHQVHlbD9UPEJsaRY-ACN0SFQklORFFbUPXh0yLRayNoBBFhZ0RNjrBA3QfsINvHi2KBpKs4ARUqAAFKYABumCYqFULDwoF2yA4MKI2Fk5AA8rsAFZoPDleaQIRwaSTajlH5-AHIGKSIyWExwWR3NoAJWQ-kCoAA7pA8t9sIQ2NhQAAVenwxHI-4sNTkSjUOgMUAASSpEt6VDgiAy5mMHwc12WyO1RssmH2p1ACuQhBooG1oAAZEC4Mh+UDyn6cFJFCV4gBtAC6HlsAD5NdrIy6phKioVSndzcJHdghIx7F6fZbmejbdIAOQAcUz2ZL7N0+kI6GQ5UiQmk2c22fKLh5bjk7NAbQA6psANaSRQAIjCEWicUSVTSGQr7eQ46AA)

And can make it reusable:

```js
// Function for mixin apply
type Constructor<T = {}> = new (...args: any[]) => T;
function applyMixin<TTarget extends Constructor, TMixin>(
  target: TTarget,
  mixin: TMixin
): TTarget & Constructor<TMixin> {
  // Apply mixin to prototype (runtime JavaScript behavior)
  Object.assign(target.prototype, mixin);
  
  // Return with proper TypeScript typing
  return target as TTarget & Constructor<TMixin>;
}
```
```js
// Apply the mixin
const UserSpeechable = applyMixin(User, speechMixin);
```

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.8.3#code/PTAEDEFcDsGMBcCWB7aoBmyBOoC2iAPRNAQwAcyAbATwFgAoeasgU1AGFUBneLSBbAB4AKqAC8oAN4BfAHzjQ0FgHdQACgB0WklgDmXAFygS0agG0AugEpx84QG4G6GAhSkKNALKFiI4Tt0WeFAWAngWaAATLg5uXn54bAAaUGFvImhZNQZQUHgAoKNhfz0gpJy8H2gi9OIGKyKSwOCAMljoHj4BLBFazKkKkFAAQQ9qSoy85FAyLGREplZ1PmgkXDYAKRIANxIAZVgsRDJggCMWAAsdlCwrCoB5U4ArFgQNEi4uRF1oNXzS+AaWbzebMFgpfAZKyOei5QZgABKQUgWDQykQ8AuMzmrBwwjBByOJzyzGIugqWGRqLyBWCH1STSCoDanA68W6vSqshh0gYDCGfVAkVelB0JCQqAYxHCWHQJFgbD2rFeF0FkgqukpQTJXDUDVAnTJPIYsDiBuVsFVVSMSpYKsFEnVsNAmrtSGg+j1A2duUp8BRaAABgAJFiUSjICHjaAkdagRAxAAkkj+FwTxhiJmoVg0MfW0kDMNy0nK9GkMP5YHYos+IQIsxYnzcJrNAFUuCwcBJYDWYk7cqa2V1Elg1GRIKdKIhYIpYywjIaPTYZAxy3z6ENRlRxpi2JC6vRBzxQO3O7aVSRJ2wJORt301KesCkuBarVCK4ezYFsIEFEpVI+56WpelAsGoADkADiLA-iw4HQi2HTIKBGgRroajfqUGiutqHq6lY0KgEMADq2AANaGKAABEobhpGeDRnO8YxNBsFUUAA)
