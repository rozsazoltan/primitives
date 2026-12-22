# Stack Overflow Question 77667262 — Answers

- Question ID: 77667262
- Question title: Laravel - redirect() vs redirect()->route() vs to_route()
- Question URL: https://stackoverflow.com/questions/77667262/laravel-redirect-vs-redirect-route-vs-to-route
- Question author: ahmad kharabsheh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77707809
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77667262/laravel-redirect-vs-redirect-route-vs-to-route/77707809#77707809
- Question author: ahmad kharabsheh

### Answer Markdown

Your question is complicated by the fact that the URL address matches the Route Name. Therefore, I will illustrate the difference between the three functions with a new example.


### Example

```php
Route::get('/path/to/whatever', function() {
    // ...
})->name('example-whatever-name');
```


### What is a `redirect()` helper

The `redirect()` is a "helper" in Laravel that performs a redirection. There are multiple ways to redirect a user to a new URL. If you provide the first parameter to the redirect function, you don't have to specify the Route Name, instead, you provide the exact URL address.

Upon invocation, it passes the parameter to the `to()` function of the Redirect class, which expects a URL address. Therefore, the original function was `redirect()->to()`, and its abbreviation became the `redirect()` helper when accepting a parameter.

```php
return redirect('/path/to/whatever'); // an alternative to "redirect()->to()"
```

```php
return redirect()->to('/path/to/whatever'); // an alternative to "Redirect::to()"
```

```php
use Illuminate\Support\Facades\Redirect;

return Redirect::to('/path/to/whatever');
```

It is evident that among the three pieces of code, the first one is the most convenient.

- [Creating Redirects](https://laravel.com/docs/redirects#creating-redirects) - Laravel Docs

For a better understanding, it is recommended to review the source code of the framework as well:

- [The source code of `redirect()`](https://github.com/laravel/framework/blob/6c53284a09b77dc7e958a41fd6da998c68ef997e/src/Illuminate/Foundation/helpers.php#L643-L650) - Laravel Framework GitHub Repository

It is clearly visible what happens when there is a parameter and when there is no parameter.


### Calling `redirect()` without parameters, interpretation of the `Redirect` class

If no parameter is provided to the `redirect()` function, it returns an instance of the `Redirect` class, where various functions can be called. Examples of such functions include "action", "route", etc. You are interested in the `route()` function.

For this `route()` function, instead of providing a URL address, you need to pass the Route Name as a parameter, and it redirects to the appropriate route based on the route name.

```php
return redirect()->route('example-whatever-name'); // an alternative to "Redirect::route()"
```

```php
use Illuminate\Support\Facades\Redirect;

return Redirect::route('example-whatever-name');
```

It is evident that among the two pieces of code, the first one is the most convenient, but (under the following title) using `to_route()` will be an even better choice.

- [Redirecting To Named Routes](https://laravel.com/docs/redirects#redirecting-named-routes) - Laravel Docs


### What is a `to_route()` helper function

- ![Status: Laravel PR - [9.x] Adds to_route helper](https://img.shields.io/github/pulls/detail/state/laravel/framework/40522?label=status) [Laravel PR - [9.x] Adds `to_route` helper](https://github.com/laravel/framework/pull/40522)

Since Laravel 9.x, the `to_route()` global function has been introduced to the framework. This is nothing more than a shorter alternative to `redirect()->route()`. In most cases, redirecting with the Route Name is much better and more readable than using a URL address. Therefore, it is wasteful to type out `redirect()->route()` for every redirection. With its abbreviated version, your code becomes shorter and perhaps more readable.

```php
return to_route('example-whatever-name'); // an alternative to "redirect()->route()"
```

- [Redirecting To Named Routes](https://laravel.com/docs/redirects#redirecting-named-routes) - Laravel Docs

For a better understanding, it is recommended to review the source code of the framework as well:

- [The source code of `to_route()`](https://github.com/laravel/framework/blob/6c53284a09b77dc7e958a41fd6da998c68ef997e/src/Illuminate/Foundation/helpers.php#L889-L892) - Laravel Framework GitHub Repository


### Extra: more information about `Redirect::class`

The `Redirect` class is what allows us to perform redirections. The previously mentioned `redirect()` "helper" simply declares this class when called without parameters. Or, when called with a parameter, it immediately passes the parameter to the `Redirect::to()` function.

To avoid the use of many use statements, "helper" functions were introduced, such as the mentioned `redirect()`, which circumvents the need for importing and using `\Illuminate\Support\Facades\Redirect`.

- [`\Illuminate\Support\Facades\Redirect`](https://laravel.com/api/11.x/Illuminate/Support/Facades/Redirect.html) - Laravel API Docs
