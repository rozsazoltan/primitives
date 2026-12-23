# Stack Overflow Question 79570478

- Question ID: 79570478
- Title: How to resolve CSFR-TOKEN mismatch in Inertia.js?
- URL: https://stackoverflow.com/questions/79570478/how-to-resolve-csfr-token-mismatch-in-inertia-js
- Question author: Himel shipu
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

CSRF-TOKEN Mismatch:

For a virtual host like app.local, when I submit a form using Inertia.js `useForm().post()`, it shows a 419 error in the app.

Steps to Reproduce:

I have just installed a new Laravel application with Vue3 and Inertia.js.

```
laravel new app_name

Vue > Laravel's built-in authentication > Pest > npm install [Yes]
```

Then I ran `php artisan serve`, and everything worked fine.

But if I create a virtual host app.local, it doesn't work and throws a CSRF-Token mismatch error.

* `@inertiajs/vue3` v2.0.7
