# Stack Overflow Question 77062994 — Answers

- Question ID: 77062994
- Question title: My Application is Loading CSS files twice?
- Question URL: https://stackoverflow.com/questions/77062994/my-application-is-loading-css-files-twice
- Question author: ii iml0sto1
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77200925
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77062994/my-application-is-loading-css-files-twice/77200925#77200925
- Question author: ii iml0sto1

### Answer Markdown

### Declare Problem

I don't understand why you're loading the `admin.ts` and a Vue file, as well as `app.ts` and another Vue file.

```blade
@if(Route::is('admin.*'))
  @vite(['resources/js/admin.ts', "resources/js/Pages/{$page['component']}.vue"])
@else
  @vite(['resources/js/app.ts', "resources/js/Pages/App/{$page['component']}.vue"])
@endif
```

### Correct Usage

```blade
@if(Route::is('admin.*'))
  @vite(['resources/js/admin.ts'])
@else
  @vite(['resources/js/app.ts'])
@endif
```

Load either `admin.ts` or `app.ts` depending on the path, that's correct. Let's forget about the Vue files. If you're using Inertia, the task is to specify on the server side which layout you want to load at the given route.

```php
return Inertia::render('name-of-vue-file');
```

Now, `admin.ts` or `app.ts` can use `'name-of-vue-file'`, when create inertia frontend app:

```js
resolve: (name) => resolvePageComponent(`./Pages/App/${name}.vue`, import.meta.glob('./Pages/App/**/*.vue')),
```

Here, name will `'name-of-vue-file'`, so will loaded `./Pages/App/name-of-vue-file.vue`.

For every route whose responsibility is rendering, it should return with `Inertia::render`, where you specify this filename.

### Source

 - [Server Side Setup](https://inertiajs.com/server-side-setup) - InertiaJS Docs
 - [Client Side Setup](https://inertiajs.com/client-side-setup) - InertiaJS Docs

After all, the essence of InertiaJS is that your frontend application can be JavaScript-based, yet you can maintain the convenience of issuing server-side instructions to determine which page you want to view. If this is not what you need, you can create a separate Laravel API application and a separate Vue application, between which you can communicate via an API.
