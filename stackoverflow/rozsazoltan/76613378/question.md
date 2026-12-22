# Stack Overflow Question 76613378

- Question ID: 76613378
- Title: The text in the span element and the border length of the span do not equal
- URL: https://stackoverflow.com/questions/76613378/the-text-in-the-span-element-and-the-border-length-of-the-span-do-not-equal
- Question author: Zachary Cui
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .text{
      max-width: 200px;
      border-bottom: 1px dotted;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
    }

<!-- language: lang-html -->

    <span class="text">dsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsl</span>

<!-- end snippet -->

When the text is very long, the bottom border is slightly wider than the text.
Is there any solution to make both strictly the same length?

![goal](https://i.sstatic.net/8dPA5.png)

I think it may be caused by not being able to accommodate the truncated first character.
