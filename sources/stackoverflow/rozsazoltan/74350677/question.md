# Stack Overflow Question 74350677

- Question ID: 74350677
- Title: hover OR focus in Tailwind CSS
- URL: https://stackoverflow.com/questions/74350677/hover-or-focus-in-tailwind-css
- Question author: Ed.an
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So I want to change the color of the text on `hover` **or** `focus`
```html
<div class="hover:text-green-500 focus:text-green-500">foo bar</div>
```

But I was wondering if is possible to compress all in one statement, so I would not need to repeat the `text-green-500` for both. I tried the code below, but it becomes an **and** statement instead of **or**.

```html
<div class="hover:focus:text-green-500">foo bar</div>
```

In pure CSS, what I'm looking for to do would be something like this:
```css
div:hover, div:focus {
  color: green
}
```

Is that possible in Tailwind CSS?
