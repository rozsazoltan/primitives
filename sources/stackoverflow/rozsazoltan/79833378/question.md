# Stack Overflow Question 79833378

- Question ID: 79833378
- Title: How can ship multiple different sources for the laravel-vite-plugin besides app.js?
- URL: https://stackoverflow.com/questions/79833378/how-can-ship-multiple-different-sources-for-the-laravel-vite-plugin-besides-app
- Question author: pileup
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Currently the app has 2 entry points for the JS and CSS files in the blade layout file:

```
{{-- layout.blade.php --}}
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>{{ $title ?? config('app.name') }}</title>
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">

    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
```

But, I have many other JS and CSS files inside `/resources/js` and `/resources/css`.

How am I supposed to deal with it?

Let's say I have another blade view that uses the above layout:
```
{{-- my_view.blade.php --}}
@extends('layouts.app')
@section('content')
@endsection
```

And I want to use some JS scripts and CSS files only for this page, what is the way to do it alongside Vite? Because currently the layout takes only the 2 main entry points.

What I did was to use `glob` to add all the css files and js files:
```
// app.js
import.meta.glob('../css/*.css', { eager: true });
import.meta.glob('../js/*.js', { eager: true });
```

But that's clearly not how I am supposed to work with Vite, because right now, every Blade view that uses this layout loads all the CSS and all the JS files 

So how am I supposed to let's say, add only `myscript.js` and `mystyle.css` to `my_view.blade.php` while using Vite best practices?
