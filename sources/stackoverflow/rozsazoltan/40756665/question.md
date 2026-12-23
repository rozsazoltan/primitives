# Stack Overflow Question 40756665

- Question ID: 40756665
- Title: How to make public folder as root in Laravel?
- URL: https://stackoverflow.com/questions/40756665/how-to-make-public-folder-as-root-in-laravel
- Question author: Martin AJ
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using the Laravel framework to create a web application. Laravel applications are accessed from `index.php` in the app's `public` directory.

The homepage route is defined as:
```php
Route::get('/', 'HomeController@index');
```
But I can only access this from the URL `https://example.com/public`.

How can I make the `/public` folder as root?


---

Curently I've found a workaround. I can create an `index.php` on the root and write a redirect code to `/public` folder. So when user enters `http://example.com/`, it will be redirected to `http://example.com/public` automatically. But still that's ugly. I don't like to see `/public` in the URL. Any suggestion?
