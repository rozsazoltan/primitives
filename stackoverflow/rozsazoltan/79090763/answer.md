# Stack Overflow Question 79090763 — Answers

- Question ID: 79090763
- Question title: Get the nullable property of a column using Laravel Schema
- Question URL: https://stackoverflow.com/questions/79090763/get-the-nullable-property-of-a-column-using-laravel-schema
- Question author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79090843
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79090763/get-the-nullable-property-of-a-column-using-laravel-schema/79090843#79090843
- Question author: rozsazoltan

### Answer Markdown

Oh, I got it. We have two functions: [`Schema.getColumnListing`](https://laravel.com/api/11.x/Illuminate/Support/Facades/Schema.html#method_getColumnListing) and [`Schema.getColumns`](https://laravel.com/api/11.x/Illuminate/Support/Facades/Schema.html#method_getColumns). Well, I didn't notice that at first. The `getColumns` method returns the table columns along with all their important properties.

```php
Schema::getColumns($tableName);
```

> Result: array of columns
>
> Column's structure
> ```json
> [
>   "name" => "columnName"
>   "type_name" => "integer"
>   "type" => "integer"
>   "collation" => null
>   "nullable" => false        // here a nullable property
>   "default" => null
>   "auto_increment" => false
>   "comment" => null
>   "generation" => null
> ]
> ```

## Answer 2 of 2

- Answer ID: 79374194
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79090763/get-the-nullable-property-of-a-column-using-laravel-schema/79374194#79374194
- Question author: rozsazoltan

### Answer Markdown

If want to query the column data for a Model, starting from Laravel 11, we can use the `ModelInspector`.

```php
use Illuminate\Database\Eloquent\ModelInspector;

$modelInspector = app(ModelInspector::class);
$inspect = $modelInspector->inspect(Model::class, 'connection');
$columns = $inspect['attributes'];
```

* [`Illuminate\Database\Eloquent\ModelInspector`](https://laravel.com/api/11.x/Illuminate/Database/Eloquent/ModelInspector.html) - Laravel 11 API
