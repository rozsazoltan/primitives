# Stack Overflow Question 79546091 — Answers

- Question ID: 79546091
- Question title: Screen Orientation Lock
- Question URL: https://stackoverflow.com/questions/79546091/screen-orientation-lock
- Question author: ENIAC
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79546135
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79546091/screen-orientation-lock/79546135#79546135
- Question author: ENIAC

### Answer Markdown

Although [some browsers support it](https://caniuse.com/mdn-api_screenorientation_lock), TypeScript will throw an error because it doesn't recognize this property yet. This is a known issue:
* [`microsoft/TypeScript-DOM-lib-generator` issue #1615: Missing "lock" method in ScreenOrientation](https://github.com/microsoft/TypeScript-DOM-lib-generator/issues/1615)
* [`microsoft/TypeScript` issue #55539: Property 'lock' does not exist on type 'ScreenOrientation'](https://github.com/microsoft/TypeScript/issues/55539)

### Alternative

You can declare it yourself in the ScreenOrientation interface:

```js
interface ScreenOrientation {
  lock(): Promise<void>;
}
```

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.8.2#code/JYOwLgpgTgZghgYwgAgMoKhCIDyVjZhxjAD2IyA3gLABQyyANqQgNYAUAlAFzIAKUUgFtgAZwgAeAG6lgAEwB8AbjoBfOnQDuoOaU0A6URiwh9pfIWJlTzNlp17Dx7GYvgr5fQFcQt1kA)

This is recommended by [HolgerJeromin in one of the issues](https://github.com/microsoft/TypeScript-DOM-lib-generator/issues/1615#issuecomment-1898849841):

```js
type OrientationLockType = "any" | "landscape" | "landscape-primary" | "landscape-secondary" | "natural" | "portrait" | "portrait-primary" | "portrait-secondary";
interface ScreenOrientation extends EventTarget {
  lock(orientation: OrientationLockType): Promise<void>;
}
```

* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.8.2#code/C4TwDgpgBA8gTgSwgO2AQ2Ag9sgMlgYwGsAVcaAXigCI1kRqoAfGgGzoBMBnAtSRltXbJuvSAFowiALZo4DZm048+EcVwgEcHOQsHIMAVzhpWAmmCxxgJhMHPVL128EkzdDpzbR31m7R4A3ACwAFAIqBBwAGZoBNAAygRwECjwSKgY2MhQEAAewCjcUACiAG4owCRyAOYQwFAA3mFQUKyERAAUVhnomDgAXLCIlVk4+MRkkACUQwAKcFjSCBoAPGVYCBwAfCGhAL5hYQDuERxYxwB0PCkolz2j-ciX7cQnZxfXyanPD5lPl0MyFeRCAA)

This can be shortened by using the already declared `OrientationType`:

```js
type OrientationLockType = "any" | "landscape" | "natural" | "portrait" | OrientationType
interface ScreenOrientation extends EventTarget {
  lock(orientation: OrientationLockType): Promise<void>;
}
```
* [TypeScript Playground](https://www.typescriptlang.org/play/?ts=5.8.2#code/C4TwDgpgBA8gTgSwgO2AQ2Ag9sgMlgYwGsAVcaAXigCI1kRqoAfGgGzoBMBnAtSRltWQYArnDSsBNMFjjBxCYFPhJUGbMjKQAsACgEqCHABmaAtADKBOBBQqU6TDigQAHsBTcoAUQBuDkjQ4AHMIYCgAbz0oKFZCIgAKWVVHDQAuWEQHdRx8Yi0IAEoMgAU4LABbBC4IAB5fLAQOAD4Abj0AXz09AHcDDiwegDoeGxQh5OynZCG44l7+wZHrWxnJtWmhkWQ5oiA)
