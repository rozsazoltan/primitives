# Stack Overflow Question 78376754

- Question ID: 78376754
- Title: Filter query using Laravel 10 using where, whereHas, orWhere
- URL: https://stackoverflow.com/questions/78376754/filter-query-using-laravel-10-using-where-wherehas-orwhere
- Question author: Muttaqin
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have created a table as follows:

Table 'adjustment' consists of columns: `id`, `adjustment_number`, `status`.

The `adjustment` table has a relationship called `materialloc`, and another relationship to `sbin`.

Then, I crafted a query program like this using Laravel 10.

```php
$query = Adjustment::with('materialloc.sbin');
         
if ($request->has('search') && $request->input('search')) {
    $searchTerm = $request->input('search');
    $query->whereHas('materialloc.sbin', function ($query) use ($searchTerm) {
        $query->where('name', 'like', '%' . $searchTerm . '%');
    });
    $query->orWhere('adjustment_number', 'like', '%' . $searchTerm . '%');
}
```

**Why doesn't the search using `adjustment_number` work?** However, when I search by name in `materialloc.sbin`, it works.

Is there something wrong with my use of `whereHas`, `where`, or `orWhere`?
