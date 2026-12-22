# Stack Overflow Question 76934418

- Question ID: 76934418
- Title: Tailwind Using bigger percentage of width on smaller screen doesn't work
- URL: https://stackoverflow.com/questions/76934418/tailwind-using-bigger-percentage-of-width-on-smaller-screen-doesnt-work
- Question author: Hakan-san
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to make `w-1/2` on large screens and `w-full` on smaller screens but it doesn't work with that way.

##### Doesn't work `w-full lg:w-1/2` (Why?)
```html
<div class="inline-flex flex-wrap w-full lg:w-1/2 mx-auto justify-center">
```

However if I tried it in vice versa it works.

##### Works `w-1/2 lg:w-full`
```html
<div class="inline-flex flex-wrap w-1/2 lg:w-full mx-auto justify-center">
```

What should I do?
I tried adding another widths and asking GPT but I couldn't manage it to work.
