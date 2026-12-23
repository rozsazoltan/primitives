# Stack Overflow Question 76929399 — Answers

- Question ID: 76929399
- Question title: How to update Laravel Eloquent column cast as collection
- Question URL: https://stackoverflow.com/questions/76929399/how-to-update-laravel-eloquent-column-cast-as-collection
- Question author: Denis
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76930042
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76929399/how-to-update-laravel-eloquent-column-cast-as-collection/76930042#76930042
- Question author: Denis

### Answer Markdown

## Solution (Laravel 8.28 or higher)

**Need use [`Illuminate\Database\Eloquent\Casts\AsCollection`](https://laravel.com/api/10.x/Illuminate/Database/Eloquent/Casts/AsCollection.html) instead of `'collection'`.**

In the [`$casts`](https://laravel.com/docs/10.x/eloquent-mutators#attribute-casting) array, you can define the types of individual keys. By specifying the classes of the types (where necessary), Laravel automatically handles the conversion. This is why the specific use of [`AsCollection::class`](https://laravel.com/api/10.x/Illuminate/Database/Eloquent/Casts/AsCollection.html) is required.

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Casts\AsCollection;

class Item extends Model
{
  protected $casts = [
    'meta' => AsCollection::class, // automatically convert value of 'meta' to Collection::class
  ];
}
```

##### More information

- [Attribute Casting (list of casts)](https://laravel.com/docs/10.x/eloquent-mutators#attribute-casting) - Laravel Docs (10.x)
- [Array, Object and Collection casting](https://laravel.com/docs/10.x/eloquent-mutators#array-object-and-collection-casting) - Laravel Docs (10.x)
- [New casts added to Laravel 8](https://laravel-news.com/as-arrayobject-and-as-collection-custom-casts) - Laravel News
- [`AsCollection::class`](https://laravel.com/api/10.x/Illuminate/Database/Eloquent/Casts/AsCollection.html) - Laravel API Docs

<br><hr>

## Solution (Laravel 7.x or lower)

`AsCollection` is available by default in Laravel 8.x or higher versions. **If you need the collection feature in an older version, you will need to [create a custom cast](https://laravel.com/docs/7.x/eloquent-mutators#custom-casts) yourself.**

Or alternately can use [`'array'`](https://laravel.com/docs/7.x/eloquent-mutators#attribute-casting) cast:

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
  protected $casts = [
    'meta' => 'array', // automatically convert value of 'meta' to array
  ];
}
```

##### More information
- [How to make Custom Cast](https://laravel.com/docs/7.x/eloquent-mutators#custom-casts) - Laravel Docs (7.x)
