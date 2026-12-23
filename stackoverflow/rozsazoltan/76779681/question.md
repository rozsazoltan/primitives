# Stack Overflow Question 76779681

- Question ID: 76779681
- Title: Laravel : Reaching nested relationship
- URL: https://stackoverflow.com/questions/76779681/laravel-reaching-nested-relationship
- Question author: DevonDahon
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Knowing the structure below, can I add a function to the `Container` class to get `records` directly with `Container::with('records')->get()` instead of `Container::with('boxes.letter.records')->get()` ?

> containers `hasMany` boxes `hasOne` letter `hasMany` records

```
class Container extends Model
{
    public function boxes(): hasMany
    {
        return $this->hasMany(Box::class);
    }
    public function letters(): hasManyThrough
    {
        return $this->hasManyThrough(Letter::class, Box::class);
    }
}
```
```
class Box extends Model
{
    public function letter(): hasOne
    {
        return $this->hasOne(Letter::class);
    }
}
```
```
class Letter extends Model
{
    public function records(): hasMany
    {
        return $this->hasMany(Record::class);
    }
}
```
