# Stack Overflow Question 6607332 — Answers

- Question ID: 6607332
- Question title: Automatic deprecated warnings for PHP methods with @deprecated annotation
- Question URL: https://stackoverflow.com/questions/6607332/automatic-deprecated-warnings-for-php-methods-with-deprecated-annotation
- Question author: Gedrox
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79827790
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/6607332/automatic-deprecated-warnings-for-php-methods-with-deprecated-annotation/79827790#79827790
- Question author: Gedrox

### Answer Markdown

### PHP 8.4

As [MAChitgarha points out](https://stackoverflow.com/a/69597958/15167500) (when he mentioned it, the introduction of this feature was still under discussion), the [Deprecated attribute](https://www.php.net/manual/en/class.deprecated.php) can be used on functions starting from PHP 8.4, and on traits and constants starting from PHP 8.5.

```php
#[\Deprecated(message: "use safe_replacement() instead", since: "1.5")]
function unsafe_function()
{
   echo "This is unsafe", PHP_EOL;
}

unsafe_function();
```

Its use is still possible, but it also leaves a warning:

> Deprecated: Function unsafe_function() is deprecated since 1.5, use safe_replacement() instead in example.php on line 9<br><br>
> This is unsafe

References:
* https://wiki.php.net/rfc/deprecated_attribute
* https://php.watch/rfcs/deprecated_attribute
* https://php.watch/versions/8.4/Deprecated

### Backward compatibility

> Unless a user-land PHP application declares a PHP class named Deprecated in the global namespace, this change should not cause any backward compatibility impact.
> 
> Any PHP symbol with the `#[Deprecated]` attribute will continue to work on older PHP versions, but they will not trigger deprecation messages on older PHP versions.
> 
> To consistently emit deprecation messages on PHP 8.4+ and older PHP versions, the applications have to emit the deprecation notice within the function or class method itself.

```php
#[\Deprecated(message: "use safe_replacement() instead", since: "1.5")]
function unsafe_function() {
    if (\PHP_VERSION_ID < 80400) {
        trigger_error('Function unsafe_function() is deprecated since 1.5, use safe_replacement() instead', E_USER_DEPRECATED);
    }

    echo "This is unsafe", PHP_EOL;
}
```
