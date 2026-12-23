# Stack Overflow Question 78376429

- Question ID: 78376429
- Title: error TS2322: Type 'string | string[]' is not assignable to type 'string'
- URL: https://stackoverflow.com/questions/78376429/error-ts2322-type-string-string-is-not-assignable-to-type-string
- Question author: awais nawaz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

[![enter image description here][1]][1]

I have an `@Input()` property with the data type `string | string[]`. Before upgrading to Angular 16, it was working fine, but after I upgraded to Angular 16, I started getting this error. I'm not sure where I went wrong. I have a component that has an input property as shown below:
```
let call this MyComponent 
@Input() info: string | string[];
```

Somewhere in my app, I am using this component and passing the `info` value:
```
// Case #1
// value = 'something in ts file'
<my-component [info]="value">
```
```
// Case #2
// arrayValue = ['a', 'b', 'c']
<my-component [info]="arrayValue">
```

I'm not sure what is wrong. I have already tried changing the type like this:
```
export type stringOrArray = string | string[];
```

However, I got the same error.


  [1]: https://i.sstatic.net/ZaJvb.png
