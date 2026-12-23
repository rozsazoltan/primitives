# Stack Overflow Question 25105736

- Question ID: 25105736
- Title: What is the order of precedence for CSS?
- URL: https://stackoverflow.com/questions/25105736/what-is-the-order-of-precedence-for-css
- Question author: Stephen
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to figure out why one of my CSS classes seems to override the other (and not the other way around)?

Here I have two CSS classes:
```css
.smallbox { 
  background-color: white;
  height: 75px;
  width: 150px;
  font-size: 20px;
  box-shadow: 0 0 10px #ccc;
  font-family: inherit;
}

.smallbox-paysummary {
  @extend .smallbox; 
  font-size: 10px;
}
```

and in my view I call:
```html
<pre class="span12 pre-scrollable smallbox-paysummary smallbox">...</pre>
```

The font (the overlapping element) shows up as `10px` instead of `20px` - could someone explain why this is the case?
