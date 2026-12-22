# Stack Overflow Question 78397400

- Question ID: 78397400
- Title: Using typeof operator to get object value type - receiving string instead of array
- URL: https://stackoverflow.com/questions/78397400/using-typeof-operator-to-get-object-value-type-receiving-string-instead-of-arr
- Question author: Aniket Ingawale
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an object where two parameters hold arrays as their values. When I try to output the types of these values using the `typeof` operator in a loop, for some reason, I always get a `string` type instead of the actual `array` value.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const add = "add"
    const edit = "edit"
    const required = {
      user: [add, edit],
      profile: [edit],
    }

    for (let p in required) {
      console.log(p, typeof(p))
    }

<!-- end snippet -->

```
Output:

string
string
```
