# Stack Overflow Question 79885303 — Answers

- Question ID: 79885303
- Question title: How can I prevent Windows PowerShell from breaking my bun/npm commands
- Question URL: https://stackoverflow.com/questions/79885303/how-can-i-prevent-windows-powershell-from-breaking-my-bun-npm-commands
- Question author: dimitris.terzz
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79885322
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79885303/how-can-i-prevent-windows-powershell-from-breaking-my-bun-npm-commands/79885322#79885322
- Question author: dimitris.terzz

### Answer Markdown

I believe that the handling of spaces in the Bun shell is related to this issue:

* [`oven-sh/bun` issue #11328 - Error calling cmd/bat scripts when both args and path contain spaces](https://github.com/oven-sh/bun/issues/11328)

Until it is fixed, the issue can be worked around in various ways, but fixing the issue itself would be the best solution.

### Invalid test cases

It appears that even when providing the full path, run into the same error.

**package.json**
```json
{
  "scripts": {
    "bump": "git add . && 'C:\\Program Files\\nodejs\\npm.cmd' version patch -m 'Release %s' && git push origin master --tags"
  }
}
```

```none
PS C:\> bun run bump --patch

'C:\Program' is not recognized as an internal or external command,
operable program or batch file.
error: script "bump" exited with code 1
```

* https://bun.sh/docs/runtime/shell

It also seems that when running via the native `$` function, we hit the same error as well.

**./scripts/bump.js**
```js
import { $ } from "bun";

await $`"git add ."`;
await $`npm version patch -m \"Release %s\""`;
await $`git push origin master --tags"`;
```

**package.json**
```json
{
  "scripts": {
    "bump": "bun scripts/bump.js"
  }
}
```

```none
PS C:\> bun run bump --patch

'C:\Program' is not recognized as an internal or external command,
operable program or batch file.
error: script "bump" exited with code 1
```

### Valid test cases

It appears that running the three commands separately is a solution, and the issue is specifically triggered by combining `&&` with a path that contains spaces.

It appears that `execSync` in the `node:child_process` implementation is independent of `$`.

* https://bun.sh/docs/runtime/nodejs-compat#nodechild_process
* https://bun.sh/reference/node/child_process/execSync
* [`./src/js/nmode/child_process.ts` line 647 - 679 `execSync`](https://github.com/oven-sh/bun/blob/68f2ea4b954de73fc95677e27efb7374e894e1d7/src/js/node/child_process.ts#L647-L679)

**./scripts/bump.js**
```js
import { execSync } from "node:child_process";

execSync("git add .", { stdio: "inherit" });
execSync("npm version patch -m \"Release %s\"", { stdio: "inherit" });
execSync("git push origin master --tags", { stdio: "inherit" });
```

**package.json**
```json
{
  "scripts": {
    "bump": "bun scripts/bump.js"
  }
}
```
