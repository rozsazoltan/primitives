# Stack Overflow Question 78294102

- Question ID: 78294102
- Title: Changing class attributes through js
- URL: https://stackoverflow.com/questions/78294102/changing-class-attributes-through-js
- Question author: ruhtra
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

```
.cards {
    width: 'window.screen.height / 15 or whatever' + px;
    height: '.cards.width * 1.5' + px;
}
```

I have this code, I want to set the width of the cards class to a percent of the screen size in some way.

I don't want to edit the size of each individual element of the class because I think it would take more processing power. Instead, I want to change the entire class so that the next element I create for that class will have these updated attributes, is there any easy way to do this?

I tried inserting a script tag in the style sheet, but that just made me feel stupid so I asked chatGPT and it couldn't understand what the problem was, so I got no help there either.
