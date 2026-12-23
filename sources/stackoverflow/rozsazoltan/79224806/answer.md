# Stack Overflow Question 79224806 — Answers

- Question ID: 79224806
- Question title: Expanding the PHPDoc of a PHP class what found in a Composer package
- Question URL: https://stackoverflow.com/questions/79224806/expanding-the-phpdoc-of-a-php-class-what-found-in-a-composer-package
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79226423
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79224806/expanding-the-phpdoc-of-a-php-class-what-found-in-a-composer-package/79226423#79226423
- Question author: rozsazoltan

### Answer Markdown

![added extra phpdoc](https://i.sstatic.net/ZLL6dF8m.png)

It's a slightly bizarre solution, but it works. I declare another class and mark it as an alias for the original class:

```php
// ide-helper.php

/**
 * @method $this autoIncrement(bool $value = true) Set INTEGER columns as auto-increment (primary key) or set NON-auto-increment
 * @method $this unsigned(bool $value = true) Set the INTEGER column as UNSIGNED (MySQL) or set NON-UNSIGNED
 */
class ColumnDefinition
{
    //
}

if (! class_exists(ColumnDefinition::class)) {
    class_alias(ColumnDefinition::class, \Illuminate\Database\Schema\ColumnDefinition::class);
}
```

With this [`class_alias`](https://www.php.net/manual/en/function.class-alias.php), my `ColumnDefinition` represent the original `ColumnDefinition` from Laravel. This way, the IDE merges the PHPDoc of the two classes.

The execution is not affected due to the [`class_exists`](https://www.php.net/manual/en/function.class-exists.php) check. Since it prevents the class from being marked as an alias during runtime.

I'm not particularly like of this solution, but for now: it works.

And since this is only needed for the IDE and does not interfere with production (the function is inherently capable of accepting a boolean variable), only the PHPDoc needed updating. Therefore, it’s better to declare it in `autoload-dev` instead of `autoload`:

```
{
    "autoload-dev": {
        "files": [
            "./src/ide-helper.php"
        ]
    }
}
```
