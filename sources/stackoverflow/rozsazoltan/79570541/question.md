# Stack Overflow Question 79570541

- Question ID: 79570541
- Title: How do I get a flex wrap element to shrink when it starts wrapping
- URL: https://stackoverflow.com/questions/79570541/how-do-i-get-a-flex-wrap-element-to-shrink-when-it-starts-wrapping
- Question author: basarat
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a row flex-wrap element with a gray background. 

* When the screen can accomodate all the items in a single row the row only takes as much width as is needed by its children

[![enter image description here][1]][1]

* When the smaller screen size causes the row to wrap, it continues to take extra space around its children as demonstrated by the gray showing up around the children

[![enter image description here][2]][2]

How can I get it to shrink so it doesn't show take up this empty space.

# Current code

```html
<div class="flex flex-col h-100 items-center justify-center bg-black">
  <div class="inline-flex shrink flex-wrap justify-center gap-2 bg-gray-600">
    <div class="h-20 w-52 bg-white"></div>
    <div class="h-20 w-52 bg-white"></div>
    <div class="h-20 w-52 bg-white"></div>
  </div>
</div>
```

Code in Playground: https://play.tailwindcss.com/16OSgVOqBc


  [1]: https://i.sstatic.net/ZtRhFemS.png
  [2]: https://i.sstatic.net/cLoOLtgY.png
