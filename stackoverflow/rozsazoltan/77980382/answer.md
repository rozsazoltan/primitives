# Stack Overflow Question 77980382 — Answers

- Question ID: 77980382
- Question title: spatie/laravel-data transfer object with array of string
- Question URL: https://stackoverflow.com/questions/77980382/spatie-laravel-data-transfer-object-with-array-of-string
- Question author: user275157
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79254072
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77980382/spatie-laravel-data-transfer-object-with-array-of-string/79254072#79254072
- Question author: user275157

### Answer Markdown

### PHPDoc with `spatie/laravel-data`

With PHPDoc, you can define the types of the class more precisely than PHP would allow natively. So, let's set the `countries` property of the class to `string[]` as follows:

* [Collections of data objects](https://spatie.be/docs/laravel-data/v4/as-a-data-transfer-object/nesting#content-collections-of-data-objects) - Spatie: Laravel-Data package Docs

```php
use Spatie\LaravelData\Data;

/**
 * @property string[] $countries
 */
class ExampleData extends Data
{
    public array $countries;
}
```

* [`@property`, `@property-read`, `@property-write`](https://docs.phpdoc.org/guide/references/phpdoc/tags/property.html) - PHPDoc Docs
* [How to mention a property in PHPDoc?](https://stackoverflow.com/a/48355464/15167500) - StackOverflow

or you can also specify the type directly above the variable, as Phil suggested with `@var`:

```php
use Spatie\LaravelData\Data;

class ExampleData extends Data
{
    /* @var string[] */
    public array $countries;
}
```

* [`@var`](https://docs.phpdoc.org/guide/references/phpdoc/tags/var.html) - PHPDoc Docs

or you can use the expression `Collection<int, string>` instead of `string[]`, however, in this case, you're not declaring an array, but a collection:

```php
use Spatie\LaravelData\Data;
use Illuminate\Support\Collection;

class ExampleData extends Data
{
    /* @var Collection<int, string> */
    public Collection $countries;
    /*
      0 => 'en',
      1 => 'de',
    */
}
```

* [Definition of a 'Type': can also use a class for type definition](https://docs.phpdoc.org/guide/references/phpdoc/types.html) - PHPDoc Docs

or you can use the `DataCollectionOf` attribute mentioned in the question if you want to declare a collection. In this case, **it expects a collection as the value**:

```php
namespace App\Data\CountryData;

use Illuminate\Support\Collection;
use Spatie\LaravelData\Data;

class CountryData extends Data
{
    public string $name;
}
```

```php
use App\Data\CountryData;
use Illuminate\Support\Collection;
use Spatie\LaravelData\Data;
use Spatie\LaravelData\Attributes\DataCollectionOf;

class ExampleData extends Data
{
    #[DataCollectionOf(CountryData::class)]
    public Collection $countries;
    /*
      0 => ['name' => 'en'],
      1 => ['name' => 'de'],
    */
}
```

* [`DataCollectionOf` attribute](https://github.com/spatie/laravel-data/blob/main/src/Attributes/DataCollectionOf.php) - `spatie/laravel-data`

<hr>

Note: Well, I realized that the question is not about Laravel or PHP... but about a package, it's just that Q didn't write its name correctly. I'll leave the PHPStorm answer here, as it doesn't require such a package.

<hr>

Using PHPStorm, you can use the [`#[ArrayShape]`](https://blog.jetbrains.com/phpstorm/2020/10/phpstorm-2020-3-eap-4/#arrayshape) attribute. While it is not enforced by PHP at runtime, tools like PHPStan or the PHPStorm IDE can catch violations during development.

```php
use JetBrains\PhpStorm\ArrayShape;

class Example
{
    #[ArrayShape(['countries' => 'string[]'])]
    public array $data;

    /*
      $data = [
        'countries' => ["en", "de", ...] // PASS
      ];
    */
}
```

* [PHPStorm: Custom PHP 8 Attributes such as `ArrayShape` - 2020.3 EAP #4](https://blog.jetbrains.com/phpstorm/2020/10/phpstorm-2020-3-eap-4/#arrayshape)
* [PHPStorm: Enhanced `ArrayShape` - 2022.1 EAP #3](https://blog.jetbrains.com/phpstorm/2022/02/phpstorm-2022-1-eap-3/)
