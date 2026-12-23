# Stack Overflow Question 78315000

- Question ID: 78315000
- Title: Parse string to int64
- URL: https://stackoverflow.com/questions/78315000/parse-string-to-int64
- Question author: David Garcia
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an issue where a string containing a 64 bit number, is being parsed by `parseInt` and some bits are lost in the process. my application uses ES5 and so `BigInt` is not available. How can I parse it as a number of 64 bit then under ES5?

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    str = "72057594044342942"
    console.log(parseInt(str));

<!-- end snippet -->
