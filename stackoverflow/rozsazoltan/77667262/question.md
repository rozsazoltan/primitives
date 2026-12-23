# Stack Overflow Question 77667262

- Question ID: 77667262
- Title: Laravel - redirect() vs redirect()->route() vs to_route()
- URL: https://stackoverflow.com/questions/77667262/laravel-redirect-vs-redirect-route-vs-to-route
- Question author: ahmad kharabsheh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In Laravel 10, let's suppose I have this route in my `web.php` file:

```
Route::get('/whatever', function() {
    return response()->json([
        'message' => 'hello from whatever route',
    ]);
})->name('whatever');
```

Now, I want to redirect from the route `/` to the route `/whatever`. I can use three statements that achieve the same results.

```
Route::get('/', function () {
    return redirect('whatever'); // works
    return redirect()->route('whatever'); // works
    return to_route('whatever'); // works
});
```

So, what is the difference between them?
