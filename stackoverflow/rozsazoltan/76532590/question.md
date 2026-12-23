# Stack Overflow Question 76532590

- Question ID: 76532590
- Title: How to dynamically change Route link in Laravel?
- URL: https://stackoverflow.com/questions/76532590/how-to-dynamically-change-route-link-in-laravel
- Question author: Learning
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

There are 4 languages in my project. How can I make the url link change according to the language chosen by the user?
EG;

    #EN
    Route::get('/about', [Controller::class, 'aboutview'])->name('aboutview');

    #DE
    Route::get('/uber-uns', [Controller::class, 'aboutview'])->name('aboutview');

    #TR
    Route::get('/hakkimizda', [Controller::class, 'aboutview'])->name('aboutview');
