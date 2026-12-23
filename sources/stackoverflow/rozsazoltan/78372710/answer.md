# Stack Overflow Question 78372710 — Answers

- Question ID: 78372710
- Question title: How to check if user logged in or no Laravel
- Question URL: https://stackoverflow.com/questions/78372710/how-to-check-if-user-logged-in-or-no-laravel
- Question author: Ibrahim Mahmoud
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78372728
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78372710/how-to-check-if-user-logged-in-or-no-laravel/78372728#78372728
- Question author: Ibrahim Mahmoud

### Answer Markdown

### Default usage

Use the [`check()`](https://laravel.com/docs/11.x/authentication#determining-if-the-current-user-is-authenticated) function to verify if the user is logged in.

```php
if (auth()->check()) {
  // User is logged in
  $user = auth()->user();
} else {
  // User is not logged in
}
```

In Blade, directives are also available for simplified invocation of these functions.

```
@auth
  // The data only available for auth user
@endauth

// and

@guest
  // Show content if unauthenticated
@endguest
```

We can explicitly specify that only logged-in users can access routes.

```php
Route::get('houses/{displayType}', [HousesController::class, 'show'])
  ->middleware('auth'); // use middleware() function to add extra middleware to route

// or can use with group() function to can add extra middleware to more route

Route::middleware('auth')->group(function () {
  Route::get('houses/{displayType}', [HousesController::class, 'show']);
})
```

### Extra configurations for using another Auth Guard

Laravel by default applies `web` session-based authentication. If you want to deviate from this, you need to communicate it properly with Laravel through settings. If you want to use token-based API authentication for default login, you need to modify the `defaults.guard` value appropriately in `config/auth.php` as per the documentation.

```php
return [
  'defaults' => [
    'guard' => 'api', // here
  ],
  'guards' => [
    // default guard
    'web' => [
      'driver' => 'session',
      'provider' => 'users',
    ],

    // can use this
    'api' => [
       'driver' => 'token',
       'provider' => 'users',
       'hash' => true,
    ],
  ],
];
```

If you prefer not to modify this, you have the option to override this value in each of your requests using the [`guard()`](https://laravel.com/docs/11.x/authentication#accessing-specific-guard-instances) function.

```php
if (auth()->guard('api')->check()) {
  // User is logged in
  $user = auth()->guard('api')->user();
} else {
  // User is not logged in
}
```
