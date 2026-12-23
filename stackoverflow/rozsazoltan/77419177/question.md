# Stack Overflow Question 77419177

- Question ID: 77419177
- Title: Tailwind CSS height screen in mobile browser
- URL: https://stackoverflow.com/questions/77419177/tailwind-css-height-screen-in-mobile-browser
- Question author: Parviz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an app that is full-screen
```html
<div class="h-screen flex flex-col">
    <div>
        Header
    </div>
    <div class="flex-1 overflow-y-auto">
        Main
    </div>
    <div>
        Footer
    </div>
</div>
```

This works normally.

[![works expected in full-screen mode][1]][1]

**In the phone browser, the bottom menu goes out of the page.**
However it works in full-screen mode.

[![works unsuccessfully with mobile browser dynamic header][2]][2]

I could not solve it. Can anyone guide me?


  [1]: https://i.sstatic.net/Hw8y9tOy.png
  [2]: https://i.sstatic.net/p3Rpy1fg.png
