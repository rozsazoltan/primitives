# Stack Overflow Question 79542999

- Question ID: 79542999
- Title: Laravel Eloquent: aggregate for table
- URL: https://stackoverflow.com/questions/79542999/laravel-eloquent-aggregate-for-table
- Question author: vbulash
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

My tables (and Laravel models relations):
`projects -> tasks -> commands`

Calculate count of tasks:
```php
$body = Project->withCount('tasks')->get();
```
Fine.

Then I want to calculate count of commands for all tasks. SQL equivalent is:
```sql
select 
    count(commands.*)
from projects
inner join tasks on tasks.project_id = projects.id
inner join commands on commands.task_id = tasks.id
```
How to get it by Eloquent? For some reasons Query Builder is not acceptable.

Unfortunately, `witchCount` is not so flexible as `with` and I cannot use at as `withCount('tasks.commands')`
