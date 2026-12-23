# Stack Overflow Question 77707071 — Answers

- Question ID: 77707071
- Question title: InertiaJS - Vue - Laravel : Utilizing CSS Files
- Question URL: https://stackoverflow.com/questions/77707071/inertiajs-vue-laravel-utilizing-css-files
- Question author: ahmad kharabsheh
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77707083
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77707071/inertiajs-vue-laravel-utilizing-css-files/77707083#77707083
- Question author: ahmad kharabsheh

### Answer Markdown

### Reflecting on your problem

```html
<link rel="stylesheet" href="../css/app.css">
```

The issue here is that the link you've written in `href` starts looking for the CSS file in the `public` folder instead of the `resources` folder. If you don't want to compile the CSS with Vite and just want to write a plain CSS file, simply place it in `public/css/app.css`. However, this is a rather basic approach. **You can generate much better code with compilation, so I recommend following one of my solutions.**

- [`public` directory](https://laravel.com/docs/10.x/structure#the-public-directory) - Laravel Docs

### Solution # 1

I assume you also want to compile the `app.css` file for the prod version. In this case, you can use the `@vite` Blade directive to load the `app.css` as well.

```
@vite(['resources/css/app.css', 'resources/js/app.js'])
```

Also, in the `vite.config.js` file, you need to add the app.css for compilation.

```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
 
export default defineConfig({
    plugins: [
        laravel([
            'resources/css/app.css',
            'resources/js/app.js',
        ]),
    ],
});
```

- [Configuring Vite for Laravel](https://laravel.com/docs/10.x/vite#configuring-vite) - Laravel Docs
- [How to Load Scripts and Styles with Vite](https://laravel.com/docs/10.x/vite#loading-your-scripts-and-styles) - Lara

### Solution # 2 (better for Inertia and another SPA solutions)

In the Laravel documentation for Inertia, another suggested method is to simply import the `app.css` into the `app.js` file in this case.

```
@vite('resources/js/app.js')
```

And let's import the `app.css` into the `app.js` file.

```
import '../css/app.css'; 
```

- [Configuring Vite for Laravel (from the second code block)](https://laravel.com/docs/10.x/vite#configuring-vite) - Laravel Docs
