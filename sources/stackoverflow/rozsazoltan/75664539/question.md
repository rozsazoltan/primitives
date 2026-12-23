# Stack Overflow Question 75664539

- Question ID: 75664539
- Title: Tailwind CSS, class precedence is not respected
- URL: https://stackoverflow.com/questions/75664539/tailwind-css-class-precedence-is-not-respected
- Question author: Michael Seltenreich
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have the following element:

```html
<td class="min-w-[10rem] max-w-[10rem] overflow-ellipsis text-sm text-text-light px-3 min-w-0"></td>
```

All of its class names are generated automatically through the component, except for the last one, `min-w-0`.

Since `min-w-0` is the last class name listed, I expect it to override `min-w-[10rem]`, the 1st class name listed. 

However, for some reason, `min-w-[10rem]` seems to take precedence. 

From Chrome dev tools:

 [![enter image description here][1]][1]

Any insights as to why, and how I can fix it? 

  [1]: https://i.sstatic.net/iwQtY.png
