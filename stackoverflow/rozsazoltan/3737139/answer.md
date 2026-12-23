# Stack Overflow Question 3737139 — Answers

- Question ID: 3737139
- Question title: Reference Guide: What does this symbol mean in PHP? (PHP Syntax)
- Question URL: https://stackoverflow.com/questions/3737139/reference-guide-what-does-this-symbol-mean-in-php-php-syntax
- Question author: gooh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79827823
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/3737139/reference-guide-what-does-this-symbol-mean-in-php-php-syntax/79827823#79827823
- Question author: gooh

### Answer Markdown

### `|>` Pipe Operator since PHP 8.5

> The pipe operator allows chaining function calls together without dealing with intermediary variables. This enables replacing many "nested calls" with a chain that can be read forwards, rather than inside-out.

```php
$title = ' PHP 8.5 Released ';

$slug = $title
    |> trim(...)
    |> (fn($str) => str_replace(' ', '-', $str))
    |> (fn($str) => str_replace('.', '', $str))
    |> strtolower(...);

var_dump($slug);
// string(15) "php-85-released"
```

References:
* https://php.watch/rfcs/pipe-operator-v3
* https://php.watch/versions/8.5/pipe-operator
* https://thephp.foundation/blog/2025/07/11/php-85-adds-pipe-operator

The previous example written with the Pipe Operator would look like this in PHP 8.4 and earlier versions:

```php
$title = ' PHP 8.5 Released ';

$slug = strtolower(
    str_replace('.', '',
        str_replace(' ', '-',
            trim($title)
        )
    )
);

var_dump($slug);
// string(15) "php-85-released"
```
