# Stack Overflow Question 79686958 — Answers

- Question ID: 79686958
- Question title: Laravel 12, Event Listener First array member is not a valid class name or object error
- Question URL: https://stackoverflow.com/questions/79686958/laravel-12-event-listener-first-array-member-is-not-a-valid-class-name-or-objec
- Question author: Mr.Singh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79687046
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79686958/laravel-12-event-listener-first-array-member-is-not-a-valid-class-name-or-objec/79687046#79687046
- Question author: Mr.Singh

### Answer Markdown

> ```php
> /*
>   @method static void listen(
>     \Illuminate\Events\QueuedClosure|callable|array|string $events,
>     \Illuminate\Events\QueuedClosure|callable|array|string|null $listener = null
>   )
> */
> class Event extends Facade {/* ... */}
> ```
> <hr>
> 
> * Source: [`Illuminate/Support/Facades/Event.php` line 9](https://github.com/laravel/framework/blob/74811d462fe6ff9ed762c2b924ec1594d84d4742/src/Illuminate/Support/Facades/Event.php#L9)
> * Related: [`Illuminate/Events/Dispatcher.php` line 82-112](https://github.com/laravel/framework/blob/74811d462fe6ff9ed762c2b924ec1594d84d4742/src/Illuminate/Events/Dispatcher.php#L82-L112)

Although the `listener` method does accept an `array` as its second parameter, you would only use that approach if you need to specify a custom function name to be called (the default being `handle`). This is actually what you did in your first example, which works correctly in this case:

```php
Event::listen(
    OTPVerificationEvent::class,
    [new OTPOnMobileListener, 'handle']
]);

Event::listen(
    OTPVerificationEvent::class,
    [new OTPOnWhatsappListener, 'handle']
]);
```
