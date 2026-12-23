# Stack Overflow Question 71621333

- Question ID: 71621333
- Title: Generating TailwindCSS JS-based safelist with function?
- URL: https://stackoverflow.com/questions/71621333/generating-tailwindcss-js-based-safelist-with-function
- Question author: christian
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm attempting to generate a `safelist` for TailwindCSS 3.0.23 using a function so I can cover some ranges.

For some reason, the classes still seem to be purged.

```js
module.exports = {
  content: ['./app/**/*.php', './resources/**/*.{php,vue,js}'],
  safelist: function() {
    let list = [
      'user-administrator:not(.wp-admin)',
    ];

    for(let i = 0; i <= 100; i += 5 ){
      list[list.length] = 'opacity-' + i;
    }

    return list;
  },
}
```

Is this type of thing possible?
