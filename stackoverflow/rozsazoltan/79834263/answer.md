# Stack Overflow Question 79834263 — Answers

- Question ID: 79834263
- Question title: How do you move the function definition for the ->when() function in Laravel Eloquent Models?
- Question URL: https://stackoverflow.com/questions/79834263/how-do-you-move-the-function-definition-for-the-when-function-in-laravel-elo
- Question author: ThePlayerRolo
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79834842
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79834263/how-do-you-move-the-function-definition-for-the-when-function-in-laravel-elo/79834842#79834842
- Question author: ThePlayerRolo

### Answer Markdown

If you want to move your `whenModeQuery` function into the `Item` model, you can do it using a scope. This way, you can access it from the `$query` variable through the Item scopes, like this:

```php
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    protected function scopeWhenModeQuery(Builder $query, ?string $mode): Builder
    {
        if (!$mode) {
            return $query;
        }

        switch ($mode) {
            case "TopFavorites":
                return $query->orderByDesc('number_favorited');
            case "BestSelling":
                return $query->orderByDesc('number_sold');
            case "RecentlyUpdated":
                return $query->orderByDesc('updated_at');
            case "ForSale":
                return $query->where('onSale', true);
            case "Offsale":
                return $query->where('onSale', false);
            default:
                return $query;
        }
    }
}
```

From Laravel v12.40.0 onward, you can also use the Scope attribute:

```php
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    #[Scope]
    protected function whenModeQuery(Builder $query, ?string $mode): Builder
    {
        if (!$mode) {
            return $query;
        }

        switch ($mode) {
            case "TopFavorites":
                return $query->orderByDesc('number_favorited');
            case "BestSelling":
                return $query->orderByDesc('number_sold');
            case "RecentlyUpdated":
                return $query->orderByDesc('updated_at');
            case "ForSale":
                return $query->where('onSale', true);
            case "Offsale":
                return $query->where('onSale', false);
            default:
                return $query;
        }
    }
}
```

And in both cases, you use it from the `$query` in your query:

```php
$items = Item::query()
    ->where('type', $itemType)
    ->when($mode, fn (Builder $query) => $query->whenModeQuery($mode))
    ->get();
```

Reference: https://laravel.com/docs/12.x/eloquent#query-scopes

## Answer 2 of 2

- Answer ID: 79834470
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79834263/how-do-you-move-the-function-definition-for-the-when-function-in-laravel-elo/79834470#79834470
- Question author: ThePlayerRolo

### Answer Markdown

As [apokryfos pointed out in the comment](https://stackoverflow.com/questions/79834263/how-do-you-move-the-function-definition-for-the-when-function-in-laravel-elo#comment140880650_79834263), the issue is that you're calling the method immediately instead of passing it as a function reference to `when()`. The correct way is:

```php
$items = Item::query()
    ->where("type", $itemType)
    ->when($mode, function (Builder $query, $mode) {
        return $this->whenModeQuery($query, $mode);
    })
    ->get();
```

Reference: https://laravel.com/docs/12.x/collections#method-when

Without any additional internal code, it can also be shortened:

```php
$items = Item::query()
    ->where("type", $itemType)
    ->when($mode, fn (Builder $query) => $this->whenModeQuery($query, $mode))
    ->get();
```

Reference: [How to use arrow functions in PHP?](https://stackoverflow.com/a/56657434/15167500)
