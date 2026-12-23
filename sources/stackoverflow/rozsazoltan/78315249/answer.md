# Stack Overflow Question 78315249 — Answers

- Question ID: 78315249
- Question title: 419 Error in Laravel 11 during registration
- Question URL: https://stackoverflow.com/questions/78315249/419-error-in-laravel-11-during-registration
- Question author: AntonyMN
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78316196
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78315249/419-error-in-laravel-11-during-registration/78316196#78316196
- Question author: AntonyMN

### Answer Markdown

Although the question doesn't explicitly mention it, I believe you've switched the default database to MongoDB as well.

Since this was set up this way after installation, it may be necessary to regenerate the table for the Session.

In Laravel 11, this command would have been automatically executed by `php artisan migrate`, but it was performed before installing MongoDB. I assume that after migrating to the new database, you would need to rerun the `migrate` command separately. Otherwise, only the session table can be created manually.

```
php artisan make:session-table
```

### More information

- [Session:_Driver Prerequisites (database)](https://laravel.com/docs/11.x/session#driver-prerequisites) - Laravel Docs
