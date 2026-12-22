# Stack Overflow Question 79219728

- Question ID: 79219728
- Title: Show Trashed Items in Laravel
- URL: https://stackoverflow.com/questions/79219728/show-trashed-items-in-laravel
- Question author: Amanda Linhan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have many products in my categories and I can get all of the products based on the category successfully. But, when I tried to get the trashed Categories (I used soft delete both in the categories and products), it gave me an error

> Call to a member function products() on null

I've tried to use a different function name, but the error still occurs.

**Models**
```php
// CategoryModel
public function products()
{
    return $this->hasMany(Product::class, 'category_id','id');
}
```

```php
// ProductModel
public function category()
{
    return $this->belongsTo(Categories::class, 'category_id','id')->withTrashed();
}
```

**Controllers**
``` php
// IndexController
public function productByCategory($name)
{
    $categories = Categories::where('name', $name)->first();
    $productsCategories = $categories->products()->get(); // the error occurs here 
    return view('products-category', compact('productsCategories','categories'));
}
```

```php
// CategoryController
public function trash()
{
    $categories = Categories::onlyTrashed()->paginate(10);
    return view("categories.trash", compact('categories'));
}
```

```php
// ProductController
public function trash()
{
    $products = Product::onlyTrashed()->paginate(10);
    return view("products.trash", compact('products'));
}
```
