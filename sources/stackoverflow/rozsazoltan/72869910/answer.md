# Stack Overflow Question 72869910 — Answers

- Question ID: 72869910
- Question title: Not a valid Inertia response
- Question URL: https://stackoverflow.com/questions/72869910/not-a-valid-inertia-response
- Question author: ibrahim khalaf
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78969392
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/72869910/not-a-valid-inertia-response/78969392#78969392
- Question author: ibrahim khalaf

### Answer Markdown

_I was surprised to find that the responses here do not contain references to official documentation._

### Disable build tools

In Laravel tests you can disable the automatic inclusion of the asset bundler that Laravel uses to compile frontend assets (JavaScript, CSS, etc.). These methods are useful when you are testing your application and want to prevent Laravel from trying to load unnecessary frontend-related files.

#### Vite (supported Laravel 9.x or above)

Starting from version `9.x`, [Laravel officially recommends using it paired with Vite](https://laravel.com/docs/11.x/vite#introduction). Therefore, the `withoutVite` command has replaced the previous `withoutMix` command.

> If you would prefer to mock Vite during testing, you may call the `withoutVite` method, which is available for any tests that extend Laravel's `TestCase` class:
>
> ```php
> test('without vite example', function () {
>    $this->withoutVite();
> 
>    // ...
> });
> ```

* [Disabling Vite In Tests](https://laravel.com/docs/11.x/vite#disabling-vite-in-tests) - Laravel 11.x Docs
* [laravel/framework #42785](https://github.com/laravel/framework/pull/42785) - GitHub
* [`withoutVite()`](https://laravel.com/api/9.x/Illuminate/Foundation/Testing/Concerns/InteractsWithContainer.html#method_withoutVite) - Laravel 9.x API
* [@JackKitley's answer](https://stackoverflow.com/a/76530066/15167500) - StackOverflow answer

#### Webpack (supported from Laravel 6.x to 8.x)

_From Laravel 9.x need [migrating back](https://laravel.com/docs/11.x/vite#migrating-back-to-mix) for Webpack using, but by default, with the higher versions, you need the guides related to Vite._

> If you would prefer to mock Webpack during testing, you may call the `withoutMix` method, which is available for any tests that extend Laravel's `TestCase` class:
>
> ```php
> test('without webpack example', function () {
>    $this->withoutMix();
> 
>    // ...
> });
> ```

* [laravel/framework PR #30900](https://github.com/laravel/framework/pull/30900) - GitHub
* [`withoutMix()`](https://laravel.com/api/8.x/Illuminate/Foundation/Testing/Concerns/InteractsWithContainer.html#method_withoutMix) - Laravel 8.x API
* [@ArnoStalpaert's answer](https://stackoverflow.com/a/73445164/15167500) - StackOverflow answer

<hr><br>

### Disable Laravel Functions

I only highlighted one thing from the [documentation (HTTP tests)](https://laravel.com/docs/11.x/http-tests#exception-handling), but there is much more in it that we can disable depending on the situation.

#### Exception Handling

> You may totally disable exception handling for a given request by invoking the `withoutExceptionHandling` method before making your request:
>
> ```php
> $response = $this->withoutExceptionHandling()->get('/');
> ```

* [Exception Handling](https://laravel.com/docs/11.x/http-tests#exception-handling) - Laravel 11.x Docs
* [`withoutExceptionHandling()`](https://laravel.com/api/11.x/Illuminate/Foundation/Testing/Concerns/InteractsWithExceptionHandling.html#method_withoutExceptionHandling) - Laravel 11.x API
