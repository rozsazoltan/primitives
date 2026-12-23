# Stack Overflow Question 79006979

- Question ID: 79006979
- Title: Why is a TS80005 error showing up in my TS code?
- URL: https://stackoverflow.com/questions/79006979/why-is-a-ts80005-error-showing-up-in-my-ts-code
- Question author: Kishan Kumar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

index.ts

```
const utils = require("./utils.ts");

console.log(utils.sqrtRoot("asd"));
```

utils.ts

```
function sqrtRoot(x: number): number {
  return Math.sqrt(x);
}

module.exports = {
  sqrtRoot,
};
```

tsconfig.json

```
{
  "compilerOptions": {
    "target": "es2016",
    "module": "commonjs",
    "strict": true,
  }
}
```

package.json

```
{
  "name": "untitled",
  "version": "1.0.0",
  "description": "",
  "main": "index.ts",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "dependencies": {
    "prettier": "^2.2.1"
  },
  "private": true,
  "devDependencies": {
    "@types/node": "^22.5.5",
    "typescript": "^5.6.2"
  }
}
```

Here are my findings:

1. On index.ts, at the require, I'm getting a TS80005. Why? I've clearly specfied this as a CommonJS project.
2. TS is breaking at the require. utils has no type data, and I can pass any datatype into the `utils.sqrtRoot`. No error from my IDE IntelliSense, or from the Compiler. It compiles with no errors.

What am I doing wrong?

I expect TS80005 to not be there, and for my IDE Intellisense or TSC to show me an error trying to pass a string into `utils.sqrtRoot()`.
