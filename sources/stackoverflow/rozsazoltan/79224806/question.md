# Stack Overflow Question 79224806

- Question ID: 79224806
- Title: Expanding the PHPDoc of a PHP class what found in a Composer package
- URL: https://stackoverflow.com/questions/79224806/expanding-the-phpdoc-of-a-php-class-what-found-in-a-composer-package
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

There is a `Illuminate\Database\Schema\ColumnDefinition` class in the `laravel/framework` package. How can I extend its PHPDoc `@method` annotations externally? This is a special class by Fluent, for example, the mentioned `->autoIncrement()` function also accepts a boolean parameter, and I need the IDE not to show a warning when running `->autoIncrement(false)`. I don't want to manually disable the IDE warning for that usage, so I am looking for a global solution.

```php
<?php

namespace Illuminate\Database\Schema;

use Illuminate\Support\Fluent;

/**
 * @method $this after(string $column) Place the column "after" another column (MySQL)
 * @method $this always(bool $value = true) Used as a modifier for generatedAs() (PostgreSQL)
 * @method $this autoIncrement() Set INTEGER columns as auto-increment (primary key)
 * ...
 */
class ColumnDefinition extends Fluent
{
    //
}
```

The only option I have found so far is to extract the class into an `ide-helper.php` file and fill it with the necessary `@method` annotations I need. However, in this case, I would have to duplicate the original `@method` annotations as well, otherwise, they would be lost, but I don't want to duplicate them (since when Laravel is updated, I would have to manually track what has changed in the original file).

I would like something like this, so I don't have to repeat the original class. I don't know if it's possible, and if it is, how to do it.
```
// ide-helper.php

namespace Illuminate\Database\Schema;

/**
 * @method $this autoIncrement(bool $value = true) Set INTEGER columns as auto-increment (primary key) or disable auto-increment
 */
class ColumnDefinition
{
    //
}
```

```json
{
    "autoload": {
        "files": [
            "./src/ide-helper.php"
        ]
    }
}
```

Note: By default, it makes sense that the IDE does not allow passing a variable, because from Laravel 11 onwards, I need to specify whether the column is auto-increment in every migration. However, I still [need to pass the `false` value](https://stackoverflow.com/q/79206937/15167500) regardless of this.
