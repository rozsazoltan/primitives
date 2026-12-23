# Stack Overflow Question 79542999 — Answers

- Question ID: 79542999
- Question title: Laravel Eloquent: aggregate for table
- Question URL: https://stackoverflow.com/questions/79542999/laravel-eloquent-aggregate-for-table
- Question author: vbulash
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79543010
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79542999/laravel-eloquent-aggregate-for-table/79543010#79543010
- Question author: vbulash

### Answer Markdown

You can add the `Task` relationship to the `Project` model and the `Command` relationship through `Task` as well.

* [Has Many Through](https://laravel.com/docs/12.x/eloquent-relationships#has-many-through) - Laravel Docs

```php
class Project extends Model
{
    function tasks()
    {
        return $this->hasMany('App\Task');
    }

    function commands()
    {
        return $this->hasManyThrough('App\Command', 'App\Task');
    }
}
```

After that, you can query both using `withCount`.

```php
Project::withCount(['tasks', 'commands']);
```
