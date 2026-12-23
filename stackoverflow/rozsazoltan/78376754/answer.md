# Stack Overflow Question 78376754 — Answers

- Question ID: 78376754
- Question title: Filter query using Laravel 10 using where, whereHas, orWhere
- Question URL: https://stackoverflow.com/questions/78376754/filter-query-using-laravel-10-using-where-wherehas-orwhere
- Question author: Muttaqin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78376861
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78376754/filter-query-using-laravel-10-using-where-wherehas-orwhere/78376861#78376861
- Question author: Muttaqin

### Answer Markdown

You need to merge `whereHas` and `orWhere` into a common search:

```php
$query = Adjustment::with('materialloc.sbin');
         
if ($request->has('search') && $request->input('search')) {
    $searchTerm = $request->input('search');
    $query->where(function ($q) use ($searchTerm) {
        $q->whereHas('materialloc.sbin', function ($query) use ($searchTerm) {
            $query->where('name', 'like', '%' . $searchTerm . '%');
        });
        $q->orWhere('adjustment_number', 'like', '%' . $searchTerm . '%');
    });
}
```

Similar themed questions:

- [Laravel - Eloquent `Has`, `With`, `WhereHas` - What do they mean?](https://stackoverflow.com/a/30232227/15167500) - Stack Overflow answer
- [How to use `orWhere` in `whereHas` in Laravel](https://stackoverflow.com/a/22887479/15167500) - Stack Overflow answer
- [Use `orWhere` with `whereHas` and `with` in eloquent](https://stackoverflow.com/a/33882741/15167500) - Stack Overflow answer
- [Eloquent Relationships: Chaining `orWhere` Clauses After Relationships](https://laravel.com/docs/11.x/eloquent-relationships#chaining-orwhere-clauses-after-relationships) - Laravel Docs

In the [referred Eloquent Relationships from Laravel Docs](https://laravel.com/docs/11.x/eloquent-relationships#chaining-orwhere-clauses-after-relationships), it is well illustrated that you enclose this condition within parentheses in a common `where` clause. While without it (as you did), there is no parentheses, which can lead to different query behavior than expected.
