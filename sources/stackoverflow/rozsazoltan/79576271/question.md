# Stack Overflow Question 79576271

- Question ID: 79576271
- Title: Scoped tailwind in NextJs page routes does not apply to media query
- URL: https://stackoverflow.com/questions/79576271/scoped-tailwind-in-nextjs-page-routes-does-not-apply-to-media-query
- Question author: fmsthird
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to scope tailwind styles to apply it only to specific pages. It works but media queries is not working. 

css file where `tailwind` is imported
```
.tw-layout {
  @tailwind base;
  @tailwind components;
  @tailwind utilities;
}
```

No additional config. Styles are working when inspected like
```
.tw-layout {
  .w-full {
    width: 100%;
  }
}
```

But the media query is 
```
@media (min-width: 1024px) {
 .lg\:flex-row {
     flex-direction: row;
 }
}
```

I'm using NextJs page routes.
