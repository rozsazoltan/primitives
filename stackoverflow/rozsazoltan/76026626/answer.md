# Stack Overflow Question 76026626 — Answers

- Question ID: 76026626
- Question title: How to set "app.locale" by Session in every Request in Laravel?
- Question URL: https://stackoverflow.com/questions/76026626/how-to-set-app-locale-by-session-in-every-request-in-laravel
- Question author: Mahe Karim
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76026766
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76026626/how-to-set-app-locale-by-session-in-every-request-in-laravel/76026766#76026766
- Question author: Mahe Karim

### Answer Markdown

I see some confusion regarding the use of different modules: **Middleware**, **Controller**

## Middleware

**The Middleware runs before the task associated with the route is executed.**. This includes starting a `Session` or checking authentication for an `/admin` route.

## Controller

**The Controller is the last thing that runs when a route is called.** For example, displaying a blade, saving a record in the database, querying some data, etc.

[![enter image description here][1]][1]

## Setting the Language

Now, let's focus on the original problem: **you want to set the language so that the appropriate language content is loaded on the website**.

**You want the page to switch to English when a link like `/locale/en` is called**. So, you want **to do this after the link is called**: using a **Controller is recommended**.

You can pass variables to the Controller, so you can also pass the language.

**app/Http/Controllers/LocalizationController.php**
```php
// ...

class LocalizationController extends Controller
{
    public function setLanguage (Request $request)
    {
         // Save selected Locale to current "Session"
         $locale = $request->locale ?? 'en';
         // App::setLocale($locale); --> There is no need for this here, as the middleware will run after the redirect() where it has already been set.
         $request->session()->put('locale', $locale);

         return redirect()->back();
     }
}
```

Then in the route, you need to call the `setLanguage` function of `LocalizationController::class` and pass the language.

**routes/web.php**
```php
Route::get(
    'locale/{locale}',
    [LocalizationController::class, 'setLanguage']
)->name('locale');

```

If you want to solve it with middleware, you won't have the opportunity to pass such variables. You need to know that the set language is `en` from somewhere. It's a good idea to save the set language in the session because you can access the stored values in the middleware. However, be careful in the future not to look for the selected language as `selected_language` if you saved it as `locale` before.

**app/Http/Middlewares/LocalizationMiddleware.php**
```php
// ...

class LocalizationMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        // Set Locale in this "Request"
        $locale = $request->session()->get('locale') ?? 'en';
        app()->setLocale($locale);

        return $next($request);
    }
}
```

**How can you set a middleware to run for a specific route in Laravel?** 

By default, all middleware specified in the `web` middleware group declared in `app/Http/Kernel.php` will run for every route. (Why? See `boot()` function in `app/Providers/RouteServiceProvider.php`, where we load `routes/web.php`)
So, you need to add your own `LocalizationMiddleware` to the `web` group as follows:

**app/Http/Kernel.php**
```php
protected $middlewareGroups = [
    'web' => [
        // ...
        \App\Http\Middleware\LocalizationMiddleware::class,
    ],
    // ...
];
```

## Summary

How will the code run?
1. By default, there is no language set, so every route where `LocalizationMiddleware` is set will prioritize English language (see code).
2. I choose the German language: `de`, in reality, I called the `/locale/de` route, which triggered the `LocalizationController` `setLanguage` function. In my session, the value of the `locale` key was set to `de`, and at the end of the function, I was redirected back to the previous link. So, as a user, I didn't notice anything.
3. Due to the redirection, the previous link (from where I called the language change) is reloaded, but now the `LocalizationMiddleware` runs again where the value associated with the `locale` key is `de`, so the middleware overrides the default language to German, and finally, the content is loaded in German from the `/lang` folder.

## Extra


If you store the language in a cookie instead of a session, the next time you visit the page, it will be loaded based on the selected language.
<br>The session is deleted after X time of inactivity. (It is configured in `config/session.php` in `lifetime` and deleted by default after 2 hours)

  [1]: https://i.sstatic.net/A3sZo.png
