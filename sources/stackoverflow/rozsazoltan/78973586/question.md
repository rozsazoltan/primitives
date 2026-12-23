# Stack Overflow Question 78973586

- Question ID: 78973586
- Title: TypeError: Invalid token at 1: https://git.new/pathToRegexpError
- URL: https://stackoverflow.com/questions/78973586/typeerror-invalid-token-at-1-https-git-new-pathtoregexperror
- Question author: user25346990
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I just deployed the project on Render, and as instructed, I had to change the backend path from localhost to `http(s)://example.onrender.com`, but it keeps giving an error related to `pathToRegexp`.

> Missing parameter name at 1: https://git.new/pathToRegexpError

```
path-to-regexp/dist/index.js:85
            throw new TypeError(Missing parameter name at ${i}: ${DEBUG_URL});
                  ^

TypeError: Missing parameter name at 1: https://git.new/pathToRegexpError
    at name (path-to-regexp/dist/index.js:85:19)
    at lexer (path-to-regexp/dist/index.js:103:27)
    at lexer.next (<anonymous>)
    at Iter.peek (path-to-regexp/dist/index.js:119:38)     
    at Iter.tryConsume (path-to-regexp/dist/index.js:125:28)
    at Iter.text (path-to-regexp/dist/index.js:141:30)     
    at consume (path-to-regexp/dist/index.js:166:29)       
    at parse (path-to-regexp/dist/index.js:197:20)
    at path-to-regexp/dist/index.js:308:74
    at Array.map (<anonymous>)

Node.js v20.15.1
[nodemon] app crashed - waiting for file changes before starting...
```

Running `npm start` gave this error.

I tried using ChatGPT for help, but it's still not working. I also tried updating my `node_modules` and checking the routes, but it's still not working.
