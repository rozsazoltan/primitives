# Stack Overflow Question 78315249

- Question ID: 78315249
- Title: 419 Error in Laravel 11 during registration
- URL: https://stackoverflow.com/questions/78315249/419-error-in-laravel-11-during-registration
- Question author: AntonyMN
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am encountering the following error in my new installation of _Laravel 11_ and _Vue.js_ when I try to submit a form, in this case, the Register form.
> 419 | PAGE EXPIRED

I have checked this [question][1] and yes, I do have `@csrf` in my register form and
```html
<meta name="csrf-token" content="{{ csrf_token() }}">
```  

**Steps to reproduce**

1) I installed a fresh instance of _Laravel 11_:
```shell
composer create-project laravel/laravel test
cd test/
```

2) I added the `laravel/ui` package
```shell
composer require laravel/ui
```

3) I added the _Vue.js_ and Auth UI
```shell
php artisan ui vue --auth
```

It gave me a warning:
> The [Controller.php] file already exists. Do you want to replace it? (yes/no) [yes]

I typed `yes` then `[Enter]`.

4) I installed the `npm` packages and initialized `vite`
```shell
npm install && npm run dev
```

5) Iniatilized the dev server and tried to register
```shell
php artisan serve
```

**Edit**
There are additional steps that were done on the same `repo`. We work with `mongodb` hence we added the MongoDB configurations as well.

6) Installed the `laravel/mongodb` package
```shell
composer require mongodb/laravel-mongodb
```

7) Added the configurations in `config/database.php` as below:
```php
'mongodb' => [
    'driver' => 'mongodb',
    'host' => env('DB_HOST', '127.0.0.1'),
    'port' => env('DB_PORT', 27017),
    'database' => env('DB_DATABASE', 'assets'),
    'username' => env('DB_USERNAME', ''),
    'password' => env('DB_PASSWORD', ''),
    'options' => [
        'database' => env('DB_AUTHENTICATION_DATABASE', 'admin'),
    ],
],
```

8) Updated `.env` file as shown below: 
```dotenv
DB_CONNECTION=mongodb
DB_HOST=127.0.0.1
DB_PORT=27017
DB_DATABASE=testdb
DB_USERNAME=
DB_PASSWORD=
```

I am hoping there's someone with a solution. 

**NB** I tried to install _Laravel 10_ and do the same processes and it works perfectly. What has changed in _Laravel 11_? Any help is appreciated.

**Edit**
Below is the contents of my `bootstrap/app.php`.

```php
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        //
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
```

and `register.blade.php`

```html
<form method="POST" action="{{ route('register') }}">
  @csrf
    <div class="row mb-3">
    // Rest of code
```

  [1]: https://stackoverflow.com/questions/52583886/post-request-in-laravel-error-419-sorry-your-session-419-your-page-has-exp
