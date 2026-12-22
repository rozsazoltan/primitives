# Stack Overflow Question 40756665 — Answers

- Question ID: 40756665
- Question title: How to make public folder as root in Laravel?
- Question URL: https://stackoverflow.com/questions/40756665/how-to-make-public-folder-as-root-in-laravel
- Question author: Martin AJ
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77670366
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/40756665/how-to-make-public-folder-as-root-in-laravel/77670366#77670366
- Question author: Martin AJ

### Answer Markdown

### Domain's document root
The domain name should point to the `/public` folder as if it were your `public_html` folder.

### Whenever a request is made to this domain, the `index.php` should be executed
You need to place an `.htaccess` file in the `/public` folder that contains the lines you mentioned, especially these:

```htaccess
# Handle Authorization Header
RewriteCond %{HTTP:Authorization} .
RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]

# Redirect Trailing Slashes If Not A Folder...
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} (.+)/$
RewriteRule ^ %1 [L,R=301]

# Send Requests To Front Controller...
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.php [L]
```

### Return the appropriate content due to Laravel routing
This way, every URL called under a domain name will start from your `/public/index.php`, which builds up your Laravel app. Eventually, it will either run the appropriate route defined in the `/routes` or return a 404 blank page if no matching route is found.

### Conclusion
The `/public` appears in the URL if your domain name points to your-project instead of `your-project/public`. Therefore, you can access your starting `index.php` with `https://example.com/public/index.php`.

```md
# normal directory tree
server
├── your-project
│   ├── app
│   ├── routes
│   ├── public        <--- domain root
│   │   ├── index.php
│   │   └── .htaccess
│   ├── ...
```

If the root of your domain points to the `/your-project/public` folder and you can still access its content using the `/public` address, then either you have incorrectly set up the Route in the `/routes/web.php` file (perhaps created a group named "public" or added the `/public` URL part to every route), or your domain is pointing to the `/your-project` folder incorrectly.

### Extra: if can't change domain's root
It is possible that you do not have control over which directory the domain name points to, for example, it may be fixed to the "public_html" directory. That's no problem.

Place the contents of the `/your-project/public` directory here. Then, at the same level as `public_html`, place the `your-project` directory. After that, modify all references in `/your-project/public/index.php` that point to the directory one level above using `../`. Instead, replace it with `../your-project`.

Example:
```
# changed directory tree (when has fixed domain's root)
server
├── your-project
│   ├── app
│   ├── routes
│   └── ...
├── public_html     <--- domain root
│   ├── index.php
│   └── .htaccess
```

```php
<?php
// your-project/public/index.php --> public_html/index.php

use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// ../your-project/ instead of ../
if (file_exists($maintenance = __DIR__.'/../your-project/storage/framework/maintenance.php')) {
    require $maintenance;
}

// ../your-project/ instead of ../
require __DIR__.'/../your-project/vendor/autoload.php';

// ../your-project/ instead of ../
$app = require_once __DIR__.'/../your-project/bootstrap/app.php';

$kernel = $app->make(Kernel::class);

$response = $kernel->handle(
    $request = Request::capture()
)->send();

$kernel->terminate($request, $response);
