# Stack Overflow Question 79420407 — Answers

- Question ID: 79420407
- Question title: for (let i = startIndex ?? 0; i < array.length; i++) SyntaxError: Unexpected token?
- Question URL: https://stackoverflow.com/questions/79420407/for-let-i-startindex-0-i-array-length-i-syntaxerror-unexpected-tok
- Question author: Madhu N
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79420441
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79420407/for-let-i-startindex-0-i-array-length-i-syntaxerror-unexpected-tok/79420441#79420441
- Question author: Madhu N

### Answer Markdown

TLDR: update your Node to at least version 14.17.

The syntax you are using was introduced in ES2020. Don't use this syntax if your project is not compatible with it. To make it compatible, you must update the processors.

* [Nullish coalescing operator (??)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) - MDN Docs since September 2020

> TypeScript 5.1 now ships JavaScript functionality that was introduced in ECMAScript 2020. As a result, at minimum TypeScript must be run in a reasonably modern runtime. For most users, this means TypeScript now only runs on Node.js 14.17 and later.
> 
> If you try running TypeScript 5.1 under an older version of Node.js such as Node 10 or 12, you may see an error like the following from running either tsc.js or tsserver.js:
> ```
> node_modules/typescript/lib/tsserver.js:2406
>   for (let i = startIndex ?? 0; i < array.length; i++) {
>                         ^
>  
> SyntaxError: Unexpected token '?'
>     at wrapSafe (internal/modules/cjs/loader.js:915:16)
>     at Module._compile (internal/modules/cjs/loader.js:963:27)
>     at Object.Module._extensions..js (internal/modules/cjs/loader.js:1027:10)
>     at Module.load (internal/modules/cjs/loader.js:863:32)
>     at Function.Module._load (internal/modules/cjs/loader.js:708:14)
>     at Function.executeUserEntryPoint [as runMain] (internal/modules/run_main.js:60:12)
>     at internal/main/run_main_module.js:17:47
> ```

* [TypeScript 5.1 Breaking Changes: ES2020 and Node.js 14.17 as Minimum Runtime Requirements](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-1.html#es2020-and-nodejs-1417-as-minimum-runtime-requirements)
