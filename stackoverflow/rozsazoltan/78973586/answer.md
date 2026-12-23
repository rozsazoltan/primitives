# Stack Overflow Question 78973586 — Answers

- Question ID: 78973586
- Question title: TypeError: Invalid token at 1: https://git.new/pathToRegexpError
- Question URL: https://stackoverflow.com/questions/78973586/typeerror-invalid-token-at-1-https-git-new-pathtoregexperror
- Question author: user25346990
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78977566
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78973586/typeerror-invalid-token-at-1-https-git-new-pathtoregexperror/78977566#78977566
- Question author: user25346990

### Answer Markdown

The `TypeError: Missing parameter name at ${i}` error was reported in issue [expressjs/express #5936](https://github.com/expressjs/express/issues/5936). It was concluded that the documentation has not been updated since the last release. They suggested the following as a temporary workaround until the update:

> Express 5.0.0 uses [`router` 2.0.0](https://github.com/pillarjs/router/blob/2e7fb67ad1b0c1cd2d9eb35c2244439c5c57891a/HISTORY.md#200--2024-09-09), which uses [`path-to-regexp` 8.0.0](https://github.com/pillarjs/path-to-regexp/releases/tag/v8.0.0) and it brings some breaking changes to path handling.
> 
> The error that you got is caused by using `:` or `*` in one of your paths, which is not followed by parameter name. In Express 5 the wildcard `*` means something different than in 4.x. In 4.x it would match anything, but in 5.0 it behaves like `:` and is a named parameter.
> 
> You should check your paths, especially ones with `:`, `*`, `?` and `+` to make sure that they are compatible with the new changes.
> 
> You can find more details in changelogs and the link shown in the error message:
> 
> * https://github.com/pillarjs/router/blob/master/HISTORY.md#200--2024-09-09
> * https://github.com/pillarjs/path-to-regexp/releases/tag/v8.0.0
> * https://github.com/pillarjs/path-to-regexp?tab=readme-ov-file#missing-parameter-name
> <hr>
>
> Source: [expressjs/express #5936, comment from krzysdz](https://github.com/expressjs/express/issues/5936#issuecomment-2340380583)

> The documentation has not been updated yet. `'(.*)'` was recommended since 5.0.0-beta.1, but won't work any more in 5.0.0. Now if you want to use your own regular expression, it has to be passed directly:
> 
> ```js
> app.get(/(.*)/, (req, res, next) => {
>     console.log(req.path, req.params); // req.params will be { '0': '/the/path' }
>     next();
> });
> ```
> <hr>
>
> Source: [expressjs/express #5936, comment from krzysdz](https://github.com/expressjs/express/issues/5936#issuecomment-2340677058)
