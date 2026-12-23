# Stack Overflow Question 76395049 — Answers

- Question ID: 76395049
- Question title: Order By Relationship (HasOne ) in Laravel
- Question URL: https://stackoverflow.com/questions/76395049/order-by-relationship-hasone-in-laravel
- Question author: Leslie Joe
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76395071
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76395049/order-by-relationship-hasone-in-laravel/76395071#76395071
- Question author: Leslie Joe

### Answer Markdown

By default, if you query a single table, there are no issues with column names. However, when you query at least two tables joined together, it may happen that the same column name exists in both tables. You need to specify which table's ID you want to order by: **table_name.column_name**.

Your condition is that if the column name is `verified_date` or `phone`. **However, your error message is referring to `id`. Are you sure the error is not in the else branch?**

```php
$query->orderBy($column, $sortBy); // get error (because not declared table name)
```

##### Solution

```php
$query->orderBy('distributors.' . $column, $sortBy);
```

(`distributors` or your model's table name, maybe `'users.' . $column`)
