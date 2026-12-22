# Stack Overflow Question 79627226 — Answers

- Question ID: 79627226
- Question title: Laravel Livewire Starter Kit - Tailwind broken out of the box?
- Question URL: https://stackoverflow.com/questions/79627226/laravel-livewire-starter-kit-tailwind-broken-out-of-the-box
- Question author: Chris
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79627364
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79627226/laravel-livewire-starter-kit-tailwind-broken-out-of-the-box/79627364#79627364
- Question author: Chris

### Answer Markdown

In the Livewire Starter Kit, TailwindCSS is declared in `./resources/css/app.css`. Based on a search of the GitHub codebase, this is injected into the DOM in `./resources/views/partials/head.blade.php`.

* [`./resources/css/app.css` line 1](https://github.com/laravel/livewire-starter-kit/blob/4d2f09640b1829f542f3aa31b5180eaacc91febe/resources/css/app.css#L1) - GitHub
* [`laravel/livewire-start-kit` search result for `app.css`](https://github.com/search?q=repo%3Alaravel%2Flivewire-starter-kit%20app.css&type=code) - GitHub
* [`./resources/views/partials/head.blade.php` line 13](https://github.com/laravel/livewire-starter-kit/blob/4d2f09640b1829f542f3aa31b5180eaacc91febe/resources/views/partials/head.blade.php#L13) - GitHub

The `partials.head` Blade file is included in the following files:

* [`laravel/livewire-start-kit` search result for `partials.head`](https://github.com/search?q=repo%3Alaravel%2Flivewire-starter-kit+partials.head&type=code) - GitHub

However, I see that `welcome.blade.php` does not reference any source that would point to the TailwindCSS you generated:

* [`./resources/views/welcome.blade.php`](https://github.com/laravel/livewire-starter-kit/blob/4d2f09640b1829f542f3aa31b5180eaacc91febe/resources/views/welcome.blade.php) - GitHub

It only contains a fixed `<style>` element with hardcoded, pre-generated TailwindCSS code, which does not update when the content of `welcome.blade.php` is modified.

So, you need to include `head.blade.php` in `welcome.blade.php` to declare the necessary dependencies (recommended):

```html
<head>
  @include('partials.head')
</head>
```

And I would delete the current entire `<head>` section, keeping only the partials.head include, since they currently contain the same content except that `partials.head` dynamically injects the latest compiled CSS via Vite, while `welcome.blade.php` currently includes hardcoded CSS.

Or you can simply add `@vite` (instead of currently `<style>` element) on its own (although that would result in code duplication).

```html
@vite(['resources/css/app.css', 'resources/js/app.js'])
```

Something like this is what I have in mind:

* [`laravel/livewire-starter-kit` PR #94](https://github.com/laravel/livewire-starter-kit/pull/94)
