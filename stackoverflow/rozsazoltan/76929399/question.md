# Stack Overflow Question 76929399

- Question ID: 76929399
- Title: How to update Laravel Eloquent column cast as collection
- URL: https://stackoverflow.com/questions/76929399/how-to-update-laravel-eloquent-column-cast-as-collection
- Question author: Denis
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using Laravel 10.

I am utilizing casting for a JSON column in the following manner:

```php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
  protected $casts = [
    'meta' => 'collection', // here
  ];
}
```

When attempting to update a value within a collection directly, for instance:

```php
$model->meta->put('test', 100);
$model->save();
```

Nothing occurs.

When I assign the variable as it is, it functions correctly.

```php
$model->meta = ['test' => 100];
$model->save();
```

However what if I only need to update/add a single element?

I have discovered the following workaround, but is this the intended behavior?

```php
$meta = $model->meta;
$meta->put('test', 100);
$model->meta = $meta;
$model->save();
```

It appears that only direct assignment works in such a case, and it seems that the cast collection does not support any of its write functionality.
