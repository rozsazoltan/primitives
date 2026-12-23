# Stack Overflow Question 79833378 — Answers

- Question ID: 79833378
- Question title: How can ship multiple different sources for the laravel-vite-plugin besides app.js?
- Question URL: https://stackoverflow.com/questions/79833378/how-can-ship-multiple-different-sources-for-the-laravel-vite-plugin-besides-app
- Question author: pileup
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79833389
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79833378/how-can-ship-multiple-different-sources-for-the-laravel-vite-plugin-besides-app/79833389#79833389
- Question author: pileup

### Answer Markdown

You can specify any number of sources for the `laravel-vite-plugin`:

**vite.config.js**
```js
export default defineConfig({
    plugins: [
        laravel([
            'resources/css/welcome.css',
            'resources/js/welcome.js',
            'resources/css/app.css',
            'resources/js/app.js',
            'resources/css/admin.css',
            'resources/js/admin.js',
        ]),
    ],
});
```

Finally, you use in each view only the ones you actually need.

**resources/views/welcome.blade.php**
```html
<!DOCTYPE html>
<head>
    {{-- ... --}}
 
    @vite(['resources/css/welcome.css', 'resources/js/welcome.js'])
</head>
```

**resources/views/app.blade.php**
```html
<!DOCTYPE html>
<head>
    {{-- ... --}}
 
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
```

**resources/views/admin.blade.php**
```html
<!DOCTYPE html>
<head>
    {{-- ... --}}
 
    @vite(['resources/css/admin.css', 'resources/js/admin.js'])
</head>
```

As you mentioned in the question, it's possible that you already have a separate `<head>`. In this case, most modern browsers will handle a secondary <head> correctly, but you can pass variables from outside to `layout.blade.php` and then use them in `@vite`. (Reference: [How to pass variable to @extends blade](https://stackoverflow.com/a/32698819/15167500) and [Can HTML contain two HEAD tags](https://stackoverflow.com/a/33110559/15167500))

**resources/views/layout.blade.php**
```html
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>{{ $title ?? config('app.name') }}</title>
    <link rel="icon" href="/favicon.ico" sizes="any">
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="/apple-touch-icon.png">

    @if(isset($sources))
        @vite($sources)
    @else
        @vite(['resources/js/app.css', 'resources/js/app.js'])
    @endif
</head>
```

**resources/views/admin.blade.php**
```php
@extends('layout', ['sources' => ['resources/js/admin.css', 'resources/css/admin.js']])

@section('content')
    <h1>Hello World</h1>
@endsection
```

Of course, you can also assemble the array passed to the plugin automatically. If your structure is known, you can read the file system accordingly and automatically collect the file paths.

For example, if you assume that every file in the js and css folders should be a separate source, but I ignore the subfolders, I would do something like this (when building the source, for instance, files used from the js/utils subfolder are bundled into the source by Vite, so you don't need to worry about that):

**vite.config.js**
```js
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import fs from 'fs';
import path from 'path';

function getFilesFromDir(dir) {
    return fs.readdirSync(dir)
        .filter(file => {
            const ext = path.extname(file);
            return (!ignoreFiles.includes(file) && (exts.length === 0 || exts.includes(ext)));
        })
        .map(file => path.join(dir, file).replace(/\\/g, '/'));
}

const cssFiles = getFilesFromDir('resources/css', ['.css']);
const jsFiles = getFilesFromDir('resources/js', ['.js']);

export default defineConfig({
    plugins: [
        laravel([
            ...cssFiles,
            ...jsFiles,
        ]),
    ],
});
```

**Note**: _It's just a quick illustrative example; there might be a better alternative._
