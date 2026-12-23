# Stack Overflow Question 79638407

- Question ID: 79638407
- Title: Laravel Vite + Bootstrap Modal not showing on document load
- URL: https://stackoverflow.com/questions/79638407/laravel-vite-bootstrap-modal-not-showing-on-document-load
- Question author: Lourd Nathaniel Gonzalez
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have created a website using Laravel 12 Vite + Blade and bootstrap. All is working fine so far but now I am trying to add a modal at the layouts so that it will load on initial visit of the website. However, I can't seem to make the modal to popup or show on page/document load.

So far here is my code

**resources\views\layouts\app.blade.php**
```html
@php
    $manifestPath = public_path('manifest.json');
    $useBuiltAssets = file_exists($manifestPath);
    $manifest = $useBuiltAssets ? json_decode(file_get_contents($manifestPath), true) : null;
@endphp

<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <!-- Meta Charset and Viewport -->
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>titlw</title>
    @hasSection('canonical')
    <link rel="canonical" href="@yield('canonical')">
    @endif

    <!-- Favicon and Icons -->
    <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon">
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Tinos:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&display=swap" rel="stylesheet">

    <!-- Styles -->
    @if ($useBuiltAssets)
    <link rel="stylesheet" href="{{ asset('' . $manifest['resources/sass/app.scss']['file']) }}">
    @else
    @vite(['resources/sass/app.scss'])
    @endif
</head>
<body class="">
    <!-- Header -->
    @include('layouts.header')

    <!-- Main Content -->
    <main id="main">
        @yield('content')
    </main>

    <div class="modal fade" id="newsLetterModal" tabindex="-1" role="dialog" aria-labelledby="newsLetterModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <h4 class="modal-title">Subscribe to our newsletter</h4>
                </div>
            </div>
        </div>
    </div>

    <!-- Footer -->
    @include('layouts.footer')

    <!-- Scripts -->
    @if ($useBuiltAssets)
        <script type="module" src="{{ asset('' . $manifest['resources/js/app.js']['file']) }}"></script>
    @else
        @vite(['resources/js/app.js'])
        @endif

    @stack('custom-scripts')
    <script defer src="{{ @Vite::asset('resources/js/newslettermodal.js') }}"></script>
</body>
</html>
```

**resources\js\app.js**
```js
import './bootstrap';
import 'bootstrap';
import 'aos'

import Alpine from 'alpinejs';
import Aos from 'aos';

window.Alpine = Alpine;

Alpine.start();
Aos.init();
```

**resources\sass\app.scss**
```css
// Variables
@import 'variables';

// Bootstrap
@import '/node_modules/bootstrap/scss/bootstrap.scss';
@import '/node_modules/bootstrap-icons/font/bootstrap-icons.css';
@import '/node_modules/aos/dist/aos.css';
```

**resources\js\newslettermodal.js**
```js
document.addEventListener('DOMContentLoaded', () => {
    const newsletterModal = new bootstrap.Modal(document.getElementById('newsLetterModal'));
    newsletterModal.show();
});
```

I can't seem to make the `newsLetterModal` to show. I'm not sure if I'm missing something or what.
