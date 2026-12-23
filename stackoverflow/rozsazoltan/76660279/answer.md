# Stack Overflow Question 76660279 — Answers

- Question ID: 76660279
- Question title: Laravel Validation class for update method
- Question URL: https://stackoverflow.com/questions/76660279/laravel-validation-class-for-update-method
- Question author: Ivan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76663230
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76660279/laravel-validation-class-for-update-method/76663230#76663230
- Question author: Ivan

### Answer Markdown

### -- Reflection to your SQL code

I don't understand it... what generated this SQL code?

> ```sql
> select
>   count(*) as aggregate
> from `category_details`
> where `slug` = dekubitus2
>   and `id` <> 
> ```

This SQL code tried found `category_details.id` but it's not exists on your structure. You used `category_details.category_id` as primary key on `category_details` table, and you used it for relationship too.

### 1.) One To One Relationship on Laravel

> [`hasOne()`](https://laravel.com/docs/10.x/eloquent-relationships#one-to-one)
> ```php
> return $this->hasOne(Phone::class, 'foreign_key', 'local_key');
> ```

##### Your relation

```php
// From Category (local) To CategoryDetails (foreign)
return $this->hasOne(CategoryDetails::class, 'category_id', 'id');
```

You used `category_details.category_id` as foreign_key, and used `category.id` as local_key. However you don't declared `category.id` column on your database.

##### `category` table structure

> ```
> category_id, parent_id, status, created_at, ...
> ```

If I want follow your structure, need declare `category.category_key` as local_key on your relationship.

### Solution # 1

Need declare your relationship with exists columns.

```php
// Category.php Model

public function details()
{
  return $this->hasOne(CategoryDetails::class, 'category_id', 'category_id');
  //      /\                  /\                    /\             /\
  //   local_model        foreign_model         foreign_key     local_key
}
```

and need declare your primary key name on your Category model:

```
protected $primaryKey = 'category_id';
``` 

### Solution # 2

Or can rename your `category.category_id` column to `category.id`. If will choise it, then your relation perfect what here declared.

<hr><br>

### 2.) Update with One To One Relationship on Laravel

```php
public function update(CategoryRequest $request, int $id)
{
  // Get category by id
  $category = Category::find($id)->firstOrFail();
  // Use ->firstOrFail() instead of ->first()
  // because if category cannot found, then don't need run update
    
  // Update category (thats ok)
  $category->update([
    'parent_id' => $request->input('parent_id'),
    'image' =>  '',
    'status' => $request->input('status') == 'on' ? 1 : 0,
    'sort_order' => $request->input('sort_order')
  ]);
    
  // Update category's details
  // Can try use ->updateOrCreate() instead of ->update()
  // - I don't know your full logic, so thats just my idea.. if details not exists when you tried update them
  $category->details->updateOrCreate([
    /* 'category_id' => $id, */ /* dont't need declare category_id, because used relationship for update running */
    'name' => $request->input('name'),
    'slug' => $request->input('slug'),
    'description' => $request->input('description'),
    'meta_title' => $request->input('meta_title'),
    'meta_description' => $request->input('meta_description')
  ]);
  
  // Redirect
  return redirect()
    ->route('categories.edit', $category->id)
    ->with('success', "Category {$category->details->name} successfully updated");
}
```
