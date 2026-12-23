# Stack Overflow Question 70504044

- Question ID: 70504044
- Title: How to extend breakpoints (screens) with new?
- URL: https://stackoverflow.com/questions/70504044/how-to-extend-breakpoints-screens-with-new
- Question author: Rasel Ahmed Chowdhury
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I would like to introduce two new breakpoints (`xxs: 540px` and `xxl: 1920px`), but I don't want to lose the default breakpoints either.

How can I do this, since the TailwindCSS `screens` property value is not considered by the configuration's `extend` property?

```js
theme: {
  extend:{
    screens:{
      xxs: '540px',
      xxl: '1920px',
    },
  },
}
```
