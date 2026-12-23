# Stack Overflow Question 79441483

- Question ID: 79441483
- Title: What's the difference between a type and a type declaration?
- URL: https://stackoverflow.com/questions/79441483/whats-the-difference-between-a-type-and-a-type-declaration
- Question author: Redgard
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

PHP [singleton type documentation](https://www.php.net/manual/en/language.types.singleton.php) says little about the **false type** and **true type** (both are also considered singleton types).

Could anybody please explain why does:
```php
function myFunction(): false
{
    return 1 < 0;
}

$result = myFunction();
var_dump($result);
```

Return **bool(false)** and not something like **false(false)** or **singleton(false)**?

This is quite frustrating because since the documentation doesn't specify whether **false type** and **true type** are return-only types or value types, I expected them to be value types, meaning creating a variable of this type should be valid, which turns out not to be the case.
