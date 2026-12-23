# Stack Overflow Question 79618365 — Answers

- Question ID: 79618365
- Question title: boolean column VS smallInteger column for storing likes/dislikes in MySQL
- Question URL: https://stackoverflow.com/questions/79618365/boolean-column-vs-smallinteger-column-for-storing-likes-dislikes-in-mysql
- Question author: dmytroshved
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79618389
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79618365/boolean-column-vs-smallinteger-column-for-storing-likes-dislikes-in-mysql/79618389#79618389
- Question author: dmytroshved

### Answer Markdown

Allow the NULL value for boolean. This way, you can handle three values: 1 (like), 0 (dislike), and NULL (withdrawn or neutral vote).

```php
$table->boolean('liked')->nullable();
```

In this case, when the vote is withdrawn, it depends on your logic whether you delete the record or set the vote to NULL. Both approaches are correct, and it only depends on the use case which one you choose to implement. For the question, I believe nullable is the correct answer, since you would use smallint for the 3 values, but it's not worth using smallint for 3 values if it's sufficient to declare 2 values (0, 1) and complement it with NULL.
