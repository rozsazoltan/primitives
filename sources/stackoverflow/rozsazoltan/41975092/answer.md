# Stack Overflow Question 41975092 — Answers

- Question ID: 41975092
- Question title: Install Laravel using Composer
- Question URL: https://stackoverflow.com/questions/41975092/install-laravel-using-composer
- Question author: FahadAkram
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 80019818
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/41975092/install-laravel-using-composer/80019818#80019818
- Question author: FahadAkram

### Answer Markdown

The missing `vendor/autoload.php` file usually indicates that Composer failed to install the project dependencies. If the project's `composer.json` file exists, run `composer install` from the project directory. Also, make sure Composer uses a compatible PHP executable with all the required extensions enabled, [as explained by nyedidikeke](https://stackoverflow.com/a/41977396/15167500).

### Use Laravel CLI

However, if you are starting a new Laravel project, you could using the official [Laravel CLI](https://github.com/laravel/cli-releases). 

Note: Using the Laravel CLI does not eliminate the need for a compatible PHP executable. Regardless of the installation method, using a PHP version that meets your Laravel version's requirements remains essential.

**Install Laravel CLI for macOS / Linux**

```shell
curl -fsSL https://laravel.com/install.sh | sh
```

**Install Laravel CLI for Windows**

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://laravel.com/install.ps1 | iex"
```

**Usage**

Then create a new application:

```shell
laravel new example-app

cd example-app
npm install && npm run build
composer run dev
```

This approach is intended for modern Laravel versions, not Laravel 5.2.

### Checking required PHP extensions

If Composer fails to install dependencies and you are using a non-standard PHP build, some required extensions may be missing or disabled. (For example, when using [static-php-cli](https://github.com/crazywhalecc/static-php-cli), choosing a build such as `spc-min` or `minimal` may not provide all the extensions required by Laravel and its dependencies.)

Run the Composer commands from the Laravel project's root directory.

```shell
# Check currently enabled PHP extensions
php -m

# Check the PHP and extension requirements of a new or existing Laravel project
composer check-platform-reqs

# If the dependencies are not yet installed but a `composer.lock` file exists
composer check-platform-reqs --lock
```

If all platform requirements are met, every entry in the `composer check-platform-reqs` output should be marked as `success`.

Otherwise, any missing or incompatible platform requirements will be marked as `failed`, you need to enable them in your `php.ini` file (if available). However, if your PHP executable does not include these extensions (as in the example above or with other custom PHP builds), you will need to install a PHP distribution that includes all the required extensions.

### Enable PHP extension in `php.ini` (if available)

Run `php --ini` to locate the active `php.ini` file. Open it and uncomment the required extensions by removing the leading semicolon (`;`).

For example, change `;extension=mbstring` to `extension=mbstring`.

Save the file and run `php -m` again to verify that the extensions are enabled. If an extension is not installed, you must install it first or use a PHP build that includes it.
