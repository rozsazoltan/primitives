# Stack Overflow Question 76071657

- Question ID: 76071657
- Title: Skip first few items in ul
- URL: https://stackoverflow.com/questions/76071657/skip-first-few-items-in-ul
- Question author: Boq7
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Trying to set a divider but I want to skip the first few items in my `ul`. Cannot get it to work.

```html
<ul>
   <li>NO divider here</li>
   <li>NO divider here</li>
   <li>NO divider here</li>
   <li>YES divider</li>
   <li>YES divider</li>
   <li>YES divider</li>
   <li>YES divider</li>
   <li>YES divider</li>
</ul>
```

My CSS with tailwind

```css
ul {
   @apply divide-y;
}
```

I cannot skip the first three items. For those three items I do NOT want the divider. How to make? 


Tried a dozen variations with this code:

css
```
ul > li:not(:nth-child(-n + 3)) {
  @apply divide-y;
}
```
