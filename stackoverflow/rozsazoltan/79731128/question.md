# Stack Overflow Question 79731128

- Question ID: 79731128
- Title: DaisyUI theme not applying, always shows default theme in Laravel + Vite + TailwindCSS
- URL: https://stackoverflow.com/questions/79731128/daisyui-theme-not-applying-always-shows-default-theme-in-laravel-vite-tailw
- Question author: Muhammad Sameed
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am working on a Laravel project with Vite, TailwindCSS, and DaisyUI.
I want to apply the "corporate" theme globally, but all DaisyUI components still appear with the default theme styling.

**tailwind.config.js**
```js
module.exports = {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.vue",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: ["corporate", "light", "dark"],
  },
};
```

**resources/views/app.blade.php**
```html
<!DOCTYPE html data-theme="corporate">
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="csrf-token" content="{{ csrf_token() }}">

        @vite(['resources/css/app.css', 'resources/js/app.js'])
    </head>
    <body class="font-sans antialiased">
        <main>
            {{ $slot }}
        </main>
    </body>
</html>
```

**resources/css/app.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

No matter what theme I put in data-theme, the components still render with the default DaisyUI look.

**Question**: Why is DaisyUI ignoring my data-theme and always showing the default theme? Is there something wrong with my tailwind.config.js or Laravel + Vite setup?
