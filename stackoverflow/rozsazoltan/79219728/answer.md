# Stack Overflow Question 79219728 — Answers

- Question ID: 79219728
- Question title: Show Trashed Items in Laravel
- Question URL: https://stackoverflow.com/questions/79219728/show-trashed-items-in-laravel
- Question author: Amanda Linhan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79219738
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79219728/show-trashed-items-in-laravel/79219738#79219738
- Question author: Amanda Linhan

### Answer Markdown

When querying the categories in `productByCategory`, include the trashed items as well. I assume that when deleting a category, you don't remove its associations with the products.

```php
$category = Category::withTrashed()->where('name', $name)->first();
```

Of course, more logic can be added, but for now, the issue is caused by the trashed categories that are associated with the products. It is not mandatory to handle deleted categories, but the `null` check would be important for error handling.

```php
public function productByCategory($name)
{
    // or without withTrashed() if the $name exists but the category has already been deleted, the result will still be null
    $category = Category::withTrashed()->where('name', $name)->first();

    // Handle case where category is not found
    if (is_null($category)) {
        abort(404, "Category not found: $name.");
    }

    // products by category
    $products = $category->products()->get();

    return view('products-category', compact('products', 'category'));
}
```

Always remember that a query may not necessarily return any results. Such cases should always be handled.

(Also, I was very confused by the incorrect use of naming conventions: for example, instead of using the singular form "category", you kept using the plural, which made the entire answer confusing at first. I have corrected these in my own response.)

### Update 

Based on the description in the comment, there should be a different return for trashed and non-trashed categories.

```php
public function productByCategory($name)
{
    $category = Category::withTrashed()->where('name', $name)->first();

    // Handle case where category is not found
    if (is_null($category)) {
        abort(404, "Category not found: $name.");
    }

    $products = $category->products()->get();

    // Return different views based on whether the category is trashed or not
    // Trashed
    if ($category->trashed()) {
        return view('trashed-products-category', compact('products', 'category'));
    }

    // Non-trashed
    return view('products-category', compact('products', 'category'));
}
```
