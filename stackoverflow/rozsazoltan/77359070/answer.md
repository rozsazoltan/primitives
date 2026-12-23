# Stack Overflow Question 77359070 — Answers

- Question ID: 77359070
- Question title: Laravel migration to change an unsignedMediumInteger column
- Question URL: https://stackoverflow.com/questions/77359070/laravel-migration-to-change-an-unsignedmediuminteger-column
- Question author: user3467896
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 77950054
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77359070/laravel-migration-to-change-an-unsignedmediuminteger-column/77950054#77950054
- Question author: user3467896

### Answer Markdown

From Laravel 11 onwards, follow the [updated instructions](https://stackoverflow.com/a/79206373/15167500).

### Up to Laravel 10.x

This way, there's no need to touch any packages. You can simply declare the `MediumInteger` type in your application and use it in the Doctrine DBAL package.

<hr>

### Requirements

- Laravel 8.x or higher
- Doctrine DBAL 3.x or higher

### Solution

#### 1. Create MediumInteger Type

Create the class corresponding to our type based on the following template:

**App\Database\Types\MediumInteger.php**
```php
<?php

namespace App\Database\Types;

use Doctrine\DBAL\Types\IntegerType;
use Doctrine\DBAL\Platforms\AbstractPlatform;

/**
 * Custom type for medium integer.
 */
class MediumInteger extends IntegerType
{
    // Important: leave it as is, Laravel Schema will look for it by this name
    const NAME = 'mediuminteger';

    public function getSQLDeclaration(array $fieldDeclaration, AbstractPlatform $platform)
    {
        // getMediumIntTypeDeclarationSQL() not defined
        // return $platform->getMediumIntTypeDeclarationSQL($fieldDeclaration);

        // _getCommonIntegerTypeDeclarationSQL() protected, so cant call it
        // return 'MEDIUMINT' . $platform->_getCommonIntegerTypeDeclarationSQL($fieldDeclaration);

        // call the generation of Integer type, prepend the missing word MEDIUM
        return 'MEDIUM' . $platform->getIntegerTypeDeclarationSQL($fieldDeclaration);
    }

    public function convertToPHPValue($value, AbstractPlatform $platform)
    {
        // This is executed when the value is read from the database. Make your conversions here, optionally using the $platform.
        return $value === null ? null : (int) $value;
    }

    public function convertToDatabaseValue($value, AbstractPlatform $platform)
    {
        // This is executed when the value is written to the database. Make your conversions here, optionally using the $platform.
        return $value === null ? null : (int) $value;
    }

    public function getName()
    {
        return self::NAME;
    }
}
```

#### 2. Use MediumInteger Type

###### a. Doctrine DBAL Native Declaration - without Laravel

Following this, declare it either globally or only in the migration where it's needed.

Important: Preferably use Laravel's built-in configuration file 
instead of that.

```php
use App\Database\Types\MediumInteger;
use Doctrine\DBAL\Types\Type;

if (! Type::hasType(MediumInteger::NAME)) {
    Type::addType(MediumInteger::NAME, MediumInteger::class);
}
```

###### b. Laravel Declaration - RECOMMENDED for Laravel

The Laravel framework provides the ability to declare custom types once we've created the corresponding classes for them. To achieve this, we need to follow the following pattern in the `config/database.php` file:

```php
use App\Database\Types\MediumInteger;

'dbal' => [
    'types' => [
        MediumInteger::NAME => MediumInteger::class,
    ],
],
```

#### 3. Result

The modification allows us to apply it in the migrations:
```
Schema::create('table', function ($table) {
    $table->mediumInteger('column')->nullable();
    $table->unsignedMediumInteger('column_unsigned')->nullable();
});
```

<hr>


### More information

- [Custom Mapping Types](https://www.doctrine-project.org/projects/doctrine-orm/en/latest/cookbook/custom-mapping-types.html) - Doctrine DBAL Docs
- [Modifying Columns](https://laravel.com/docs/10.x/migrations#modifying-columns-on-sqlite) - Laravel Docs

## Answer 2 of 2

- Answer ID: 79206373
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77359070/laravel-migration-to-change-an-unsignedmediuminteger-column/79206373#79206373
- Question author: user3467896

### Answer Markdown

Starting with Laravel 11, Doctrine DBAL is no longer necessary, which means the approach to addressing this question has also changed.

* [Doctrine DBAL Removal](https://laravel.com/docs/11.x/upgrade#doctrine-dbal-removal) - Laravel 11.x Upgrade Guide

Laravel 11 introduces a built-in solution via its Schema facade, which now includes the long-awaited functionality for mediumInteger.

* [`mediumInteger()`](https://laravel.com/docs/11.x/migrations#column-method-mediumInteger) - Laravel 11.x Docs: Migrations
* [`unsignedMediumInteger()`](https://laravel.com/docs/11.x/migrations#column-method-unsignedMediumInteger) - Laravel 11.x Docs: Migrations
