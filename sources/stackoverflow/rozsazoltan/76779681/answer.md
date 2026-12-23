# Stack Overflow Question 76779681 — Answers

- Question ID: 76779681
- Question title: Laravel : Reaching nested relationship
- Question URL: https://stackoverflow.com/questions/76779681/laravel-reaching-nested-relationship
- Question author: DevonDahon
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76780203
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76779681/laravel-reaching-nested-relationship/76780203#76780203
- Question author: DevonDahon

### Answer Markdown

## Solution # 1 ([`hasManyThrough`](https://laravel.com/docs/10.x/eloquent-relationships#has-many-through) with joins)

Yes, you can access the records of a 3rd table directly through the use of [`hasManyThrough`](https://laravel.com/docs/10.x/eloquent-relationships#has-many-through), however need use `joins` to will can connect more tables.

```php
class Container extends Model
{
    public function records(): hasManyThrough
    {
        return $this->hasManyThrough(Box::class, Letter::class)
                    ->join('records', 'letters.id', '=', 'records.letter_id')
                    ->select('records.*');
    }
}
```

## Solution # 2 ([`hasManyDeep`](https://github.com/staudenmeir/eloquent-has-many-deep) by package)

Package: [staudenmeir/eloquent-has-many-deep](https://github.com/staudenmeir/eloquent-has-many-deep)

However, this allows you to quickly handle this multi-table relationship. With [`hasManyDeep`](https://github.com/staudenmeir/eloquent-has-many-deep), you can define complex relationships across multiple tables with ease.

```php
class Container extends Model
{
    public function records(): hasManyDeep
    {
        return $this->hasManyDeep(Record::class, [Box::class, Letter::class]);
    }
}
```

[About hasManyDeep from Laravel News](https://laravel-news.com/hasmanydeep-package)
