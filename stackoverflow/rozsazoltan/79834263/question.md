# Stack Overflow Question 79834263

- Question ID: 79834263
- Title: How do you move the function definition for the ->when() function in Laravel Eloquent Models?
- URL: https://stackoverflow.com/questions/79834263/how-do-you-move-the-function-definition-for-the-when-function-in-laravel-elo
- Question author: ThePlayerRolo
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm building a way to organize Items based on different requests:

```php
$items = Item::query()
    ->where("type", $itemType)
    ->when($mode, function (Builder $query, $mode) {
        switch ($mode) {
            case "TopFavorites":
                return $query->orderByDesc('number_favorited');
            case "BestSelling":
                return $query->orderByDesc('number_sold');
            case "RecentlyUpdated":
                return $query->orderByDesc('updated_at');
            case "ForSale":
                return $query->where("onSale", true);
            case "Offsale":
                return $query->where("onSale", false);
        }
    })
    ->get();
```

I'm wondering if you can move the function in when to an external function in the controller class. I tried doing so however it seems the $query variable is not carried over even if you add it as an argument.

```php
private function whenModeQuery(Builder $query, string $mode) {
    switch ($mode) {
        case "TopFavorites":
            return $query->orderByDesc('number_favorited');
        case "BestSelling":
            return $query->orderByDesc('number_sold');
        case "RecentlyUpdated":
            return $query->orderByDesc('updated_at');
        case "ForSale":
            return $query->where("onSale", true);
        case "Offsale":
            return $query->where("onSale", false);
    }
}
```

```php
$items = Item::query()
    ->where("type", $itemType)
    ->when($mode, $this->whenModeQuery($query, $mode))
    ->get();
```

The code above gives me a `Undefined variable $query` error.
