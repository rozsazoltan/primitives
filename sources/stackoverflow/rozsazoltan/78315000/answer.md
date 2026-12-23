# Stack Overflow Question 78315000 — Answers

- Question ID: 78315000
- Question title: Parse string to int64
- Question URL: https://stackoverflow.com/questions/78315000/parse-string-to-int64
- Question author: David Garcia
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78315064
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78315000/parse-string-to-int64/78315064#78315064
- Question author: David Garcia

### Answer Markdown

If you want to introduce a new function into an older version of software, we apply so-called polyfills for that purpose.

You can also find such a thing for BigInt on the internet.

[big-integer (npmjs.com)](https://www.npmjs.com/package/big-integer)

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Original example
    var str = "72057594044342942";
    var bigIntNum = bigInt(str);
    console.log('original', bigIntNum.toString());

    // Calculate
    console.log('+3', bigIntNum.add(3).toString());
    console.log('-3', bigIntNum.minus(3).toString());

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/big-integer/1.6.52/BigInteger.min.js" integrity="sha512-9Ep9DTmyYR7ilaRntBdTgdiAWg/hDjwbkgxjt04LAZdHWdo5k0eQoxmvdjz99hPSvh7R2M2LWk3DvaWer6f9mA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

<!-- end snippet -->
