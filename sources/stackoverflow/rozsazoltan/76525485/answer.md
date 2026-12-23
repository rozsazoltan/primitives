# Stack Overflow Question 76525485 — Answers

- Question ID: 76525485
- Question title: Division By Zero Error In Laravel Web App
- Question URL: https://stackoverflow.com/questions/76525485/division-by-zero-error-in-laravel-web-app
- Question author: Kevin Hawk
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76525533
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76525485/division-by-zero-error-in-laravel-web-app/76525533#76525533
- Question author: Kevin Hawk

### Answer Markdown

```php
$percentage = $difference / $previous_month * 100;
```

I assume it may occur that "there is no previous month", in which case we refer to it as "the first month". In this case, the value of the "previous month" is 0, and division by 0 is not possible. Therefore, we need to check whether the value of the "previous month" is 0 or not. If it is 0, we do not perform the division.If it is not 0, then we proceed with the division.

```
$percentage = $previous_month === 0 ? 0 : $difference / $previous_month * 100;
```

In PHP, there is an option to write a short if-else syntax as follows: `"condition - true or false result" ? "what happens if true" : "what happens if false"`. In my case, I set the condition to check if the value of the previous month is 0. After the "?", I wrote 0 fixedly because I assume that in this case, the percentage value will be 0%. However, you can modify this value to anything you desire. After the ":", I included the original formula, as in that case, the value of the previous month is definitely not 0.
