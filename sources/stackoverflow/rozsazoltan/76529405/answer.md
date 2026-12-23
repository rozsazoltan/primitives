# Stack Overflow Question 76529405 — Answers

- Question ID: 76529405
- Question title: Getting "403 - Unauthorized" error when accessing a resource
- Question URL: https://stackoverflow.com/questions/76529405/getting-403-unauthorized-error-when-accessing-a-resource
- Question author: KIM CHAN
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76529510
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76529405/getting-403-unauthorized-error-when-accessing-a-resource/76529510#76529510
- Question author: KIM CHAN

### Answer Markdown

### Use `Gate`

You need to define (in your Provider --> ex. `App\Providers\AuthServiceProvider`) every permission what you want will use on your code.

```php
use Illuminate\Support\Facades\Gate;

Gate::define('create: software', function ($user) {
  return $user->hasPermission('create:software'); // check that user has permission for "create:software";
});
```

You can basically retrieve every permission from Laravel and define them using a foreach loop:

```php
use Illuminate\Support\Facades\Gate;

$permissions = Permission::get();
foreach($permissions as $permission) {
  Gate::define($permission, function ($user) use ($permission) {
    return $user->hasPermission($permission);
  });
}
```

[Writing Gates on Laravel](https://laravel.com/docs/10.x/authorization#writing-gates) - Laravel Docs

### Now working `$this->authorize`

```php
$this->authorize('create:software'); // will return 403 error response if not allowed, else do nothing
```

[Via Controller Helpers on Laravel (authorize)](https://laravel.com/docs/10.x/authorization#via-controller-helpers) - Laravel Docs

Thats "helper" called `Gate::authorize()` function with `$user` data, and will run the defined function that will return `true` or `false`.

If not allowed this permission for user, then `authorize()` automatically return with 403 error response.

However, if you need only `true` or `false` result without automatically response, will can use `can()` function.

```php
$this->can('create:software'); // return true or false
```

Thats "helper" just called `Gate::allows()` function.

[Authorization Actions via Gate](https://laravel.com/docs/10.x/authorization#authorizing-actions-via-gates) - Laravel Docs
