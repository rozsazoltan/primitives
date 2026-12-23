# Stack Overflow Question 79489328 — Answers

- Question ID: 79489328
- Question title: i want to redirect to home page while page not found (404) in laravel
- Question URL: https://stackoverflow.com/questions/79489328/i-want-to-redirect-to-home-page-while-page-not-found-404-in-laravel
- Question author: vishal panara
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79489335
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79489328/i-want-to-redirect-to-home-page-while-page-not-found-404-in-laravel/79489335#79489335
- Question author: vishal panara

### Answer Markdown

By default, we store our application's routes in the `./routes` folder. Within this, the `web.php` file contains the routes related to the website.  

* [The Default Route Files](https://laravel.com/docs/12.x/routing#the-default-route-files) - Laravel 12.x Docs

### Redirect only a URL to homepage (by Laravel)

**Note:** _However, this approach can easily cover 1-2 cases. For multiple cases, this solution requires too much effort and code repetition. See more below: `Redirect::fallback()`_

Laravel and calling `filename.php`? Something's not right here. In any case, if I assume that `product.php` also returns Laravel's 404 error page, create a Route for it so you can redirect it:

* [Basic Routing - `Route::get()`](https://laravel.com/docs/12.x/routing#basic-routing) - Laravel 12.x Docs

```php
Route::get('/product.php', function () {
    return redirect('/');
});
```

And there is a shorter method for this solution as well:  

* [Redirect routes - `Route::redirect()`](https://laravel.com/docs/12.x/routing#redirect-routes) - Laravel 12.x Docs

```php
Route::redirect('/product.php', '/');
```

And you can also permanently redirect it by either passing a 301 status code as the third attribute to the previous function or by using this function:  

```php
// Route::redirect('/product.php', '/', 301); // or:
Route::permanentRedirect('/product.php', '/');
```

### Redirect only a page to homepage (by Apache) - not recommended

**Note:** _I do not recommend this solution. Laravel's routing system is far more sophisticated, offers many more possibilities, and provides much better control over how incoming requests are handled._

In a Laravel application, the `.htaccess` file is located in `./public/.htaccess`.

* [`laravel/laravel` `./public/.htaccess`](https://github.com/laravel/laravel/blob/12.x/public/.htaccess) - GitHub

If `product.php` is not part of the Laravel project and you only get a plain 404 error page (meaning Laravel is not running and returning its own response), you can solve the problem using `.htaccess`:

```apache
RewriteEngine On

# Redirect product.php to https://example.com
RewriteCond %{REQUEST_URI} ^/product\.php$ [NC]
RewriteRule ^(.*)$ https://example.com [L,R=301]
```

### Handling non-existent URLs (by Laravel) - recommended

**Note:** _In this case, I recommend this approach because you have multiple such routes. This way, you don't need to declare every incorrect URL individually; you can simply catch all exceptions at once._

Any URL without a declared route can be caught using `::fallback`. Here, we can interpret the URL, log it, and determine where to redirect the visitor—figuring out what they might have been looking for.  

* [Fallback Routes - `Route::fallback()`](https://laravel.com/docs/12.x/routing#fallback-routes) - Laravel 12.x Docs

I injected a handler where I assume that the old and new websites have a roughly similar structure, with the only difference being the removal of `.php` extensions. If I detect this, I simply remove the extension. Otherwise, if preferred, all caught incorrect requests can be redirected to the homepage.

```php
Route::fallback(function () {
    $requestUri = request()->path();

    // If the URL ends with .php, remove the extension and redirect
    if (str_ends_with($requestUri, '.php')) {
        $newUri = substr($requestUri, 0, -4); // Remove the .php extension
        return redirect($newUri, 301); // Redirect to the new URL without .php
    }

    // If no matching route is found, redirect to the homepage
    return redirect('/');
});
```
