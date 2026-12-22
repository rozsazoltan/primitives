# Stack Overflow Question 76480315

- Question ID: 76480315
- Title: Laravel Ascending order records display
- URL: https://stackoverflow.com/questions/76480315/laravel-ascending-order-records-display
- Question author: John Peter
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

  I'm creating a Laravel project. I have retrieved the data from the database and I am viewing it in JSON format in ascending order. I tried the example, but it's not working. What I have tried so far is attached below.


```php
$keyword = $request->get('search');
$perPage = 25;

if (!empty($keyword)) {
    $courses = Course::where('name', 'LIKE', "%$keyword%")
        ->all()->paginate($perPage);
} else {
    $courses = Course::all()->paginate($perPage);
}

return response()->json($courses)->orderBy('id', 'asc')->get();
```

    
