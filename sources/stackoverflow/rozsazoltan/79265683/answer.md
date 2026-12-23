# Stack Overflow Question 79265683 — Answers

- Question ID: 79265683
- Question title: PHP 7 and same name for method and class
- Question URL: https://stackoverflow.com/questions/79265683/php-7-and-same-name-for-method-and-class
- Question author: cdarwin
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79265746
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79265683/php-7-and-same-name-for-method-and-class/79265746#79265746
- Question author: cdarwin

### Answer Markdown

Until PHP 7.x, if a class did not have a `__construct()` method, a method named after the class itself functioned as the constructor (which I find illogical). From PHP 7.x onwards, this behavior was deprecated, and as of PHP 8.x, it has been completely removed.

> Old-style constructors: Prior to PHP 8.0.0, classes in the global
> namespace will interpret a method named the same as the class as an
> old-style constructor. That syntax is deprecated, and will result in
> an [E_DEPRECATED](https://www.php.net/manual/en/errorfunc.constants.php#constant.e-deprecated) error but still call that function as a constructor.
> If both `__construct()` and a same-name method are defined,
> `__construct()` will be called.
> 
> In namespaced classes, or any class as of PHP 8.0.0, a method named
> the same as the class never has any special meaning.
> 
> Always use `__construct()` in new code.
> <hr>
> 
> Source: [Constructors and Destructors](https://www.php.net/manual/en/language.oop5.decon.php)

> PHP 4 style constructors (methods that have the same name as the class they are defined in) are deprecated, and will be removed in the future. PHP 7 will emit [E_DEPRECATED](https://www.php.net/manual/en/errorfunc.constants.php#constant.e-deprecated) if a PHP 4 constructor is the only constructor defined within a class. Classes that implement a `__construct()` method are unaffected.
> ```php
> class foo {
>     function foo() {
>         echo 'I am the constructor';
>     }
> }
> ```
> <hr>
> 
> Source: [Deprecated features in PHP 7.0.x](https://www.php.net/manual/en/migration70.deprecated.php)

Since you are using a version of PHP prior to 8.x, the `helloWorld()` method was executed both during the class declaration (as it acted as a constructor) and later when explicitly called by you. This explains why the output appeared twice. From PHP 8.x onward, this behavior is removed, and such methods are no longer treated as constructors.

If you add a `__construct()` method (even if it's empty), it will become the primary constructor, and the `helloWorld()` method will no longer be executed during class declaration.
