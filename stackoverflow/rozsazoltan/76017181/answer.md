# Stack Overflow Question 76017181 — Answers

- Question ID: 76017181
- Question title: laravel adjacency list - get subquery exists depth
- Question URL: https://stackoverflow.com/questions/76017181/laravel-adjacency-list-get-subquery-exists-depth
- Question author: rst630
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76017273
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76017181/laravel-adjacency-list-get-subquery-exists-depth/76017273#76017273
- Question author: rst630

### Answer Markdown

## Count SubQuery - WhereCount

You can get subquery row count with the "whereCount" function.

https://laravel.com/docs/10.x/eloquent-relationships#counting-related-models

Example with your code:
```php
$categories =
  Partner::restaurants()
    ->withCount('rootCategory', function (Builder $query) {
       $query->descendants()->whereDepth('>', 1)->exists();
    })
    ->get()
    ->pluck('rootCategory');
```
