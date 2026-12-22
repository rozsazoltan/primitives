# Stack Overflow Question 76435887

- Question ID: 76435887
- Title: What do input min and max actually do?
- URL: https://stackoverflow.com/questions/76435887/what-do-input-min-and-max-actually-do
- Question author: user22009348
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I was expecting `min` and `max` for `<input>` to limit the selectable options to the range in between the two values. They do in `<input type="number">`, for example. But with `type="datetime-local"` they don't. As far as I can tell, they don't actually do much of *anything*?

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <label for="select_start">Without min/max</label>
    <input type="datetime-local" id="select_start">

    <label for="select_end">With min/max</label>
    <input type="datetime-local" id="select_end" min="2023/5/9" max="2023/6/8">

<!-- end snippet -->

Both are exactly the same, so far as I can tell (viewing them on Google Chrome in 2023).

*Do* `min` and `max` actually do anything? And what *can* I do to limit the selectable options to the desired range?
