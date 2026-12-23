# Stack Overflow Question 78293325 — Answers

- Question ID: 78293325
- Question title: Laravel - Handling Multiple routes through one click
- Question URL: https://stackoverflow.com/questions/78293325/laravel-handling-multiple-routes-through-one-click
- Question author: Sky_0820
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78293613
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78293325/laravel-handling-multiple-routes-through-one-click/78293613#78293613
- Question author: Sky_0820

### Answer Markdown

If you only need to use one database at a time, you can simply modify the basic MySQL connection, but you can also declare new connections as needed in the `config/database.php` file.

```php
return [
  'connections' => [
    'mysql' => [
      'driver' => 'mysql',
      'url' => env('DATABASE_URL'),
      'host' => env('DB_HOST', '127.0.0.1'),
      'port' => env('DB_PORT', '3306'),
      'database' => env('DB_DATABASE', 'forge'),
      'username' => env('DB_USERNAME', 'forge'),
      'password' => env('DB_PASSWORD', ''),
      // ...
    ],
    'another_name' => [
      'driver' => 'mysql',
      'url' => env('DATABASE_URL'),
      'host' => env('DB_HOST', '127.0.0.1'),
      'port' => env('DB_PORT', '3306'),
      'database' => env('DB_DATABASE', 'forge'),
      'username' => env('DB_USERNAME', 'forge'),
      'password' => env('DB_PASSWORD', ''),
      // ...
    ],
  ],
];
```

Let's assume that the database selection occurs at the /login URL, and the database usage takes place on all routes starting with /admin. You can declare a middleware that will be associated with every route starting with /admin, and for such a route, it will set the name of the selected database.

At the /login URL, you can save the name of the selected database into a session variable. Afterward, you redirect the user to an /admin/tables or some kind of homepage, where the middleware is triggered. The middleware then utilizes the session variable, retrieves the requested database name, and sets it in the connection as follows.

```php
/* app/Http/Middlewares/DatabaseSelector.php */

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;

class DatabaseSelector
{
  public function handle(Request $request, Closure $next)
  {
    if (! $request->session()->exists('selectedDatabase')) {
       return redirect()->to('login');
    }

    $databaseName = $request->session()->get('selectedDatabase');

    if (config('database.connections.another_name.database') !== $databaseName) {
      DB::disconnect('another_name');
      Config::set('database.connections.another_name.database', $databaseName);
      DB::reconnect('another_name');
    }

    return $next($request);
  }
}
```

```php
/* app/Http/Kernel.php */

protected $routeMiddleware = [
  // Other middleware declarations...
  'DatabaseSelector' => \App\Http\Middleware\DatabaseSelector::class,
];
```

```php
/* routes/web.php */

Route::prefix('admin')->middleware('DatabaseSelector')->group(function () {
  // Define routes under /admin here
  Route::get('/', function () {
    // Your route logic here
  });

  // Add more routes as needed
});
```

So, on every /admin route where the `DatabaseSelector` runs, you can use `DB::connection('another_name')` for querying. You can associate Eloquent Models with it by setting the $connection value to `another_name` in the Model file, etc.


The connection named `another_name` will always connect to the database with the selected name. On the /login page, its only job is to precisely write the name of the database to the `selectedDatabase` session variable, selecting one from the 5 databases available.

```php
/* routes/web.php */

Route::get('/login', 'DatabaseController@showSelectDatabase')->name('login');
Route::post('/login', 'DatabaseController@selectDatabase');
```

```php
/* app/Http/Controllers/DatabaseController.php */

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class DatabaseController extends Controller
{
  public function showSelectDatabase()
  {
    $databases = ['database1', 'database2', 'database3', 'database4', 'database5'];

    return view('login', ['databases' => $databases]);
  }

  public function selectDatabase(Request $request)
  {
    $selectedDatabase = $request->input('selectedDatabase');
    
    Session::put('selectedDatabase', $selectedDatabase);

    return redirect('/admin');
  }
}
```

```html
<!-- login blade -->

<ul>
  @foreach($databases as $database)
    <li>
      <!-- this Route::post calls the login and passes it the hidden input field, there is one separate form for each of your databases -->
      <form method="post" action="{{ route('login') }}">
        @csrf
        <input type="hidden" name="selectedDatabase" value="{{ $database }}">
        <button type="submit">{{ $database }}</button>
      </form>
    </li>
  @endforeach
</ul>
```

Of course, I tried to demonstrate the logic. Try to interpret and consider what logic you would need. The key is that you can declare connections, and you can modify their data at runtime based on the description. I provided you with an example where you can select the database at the /login URL, and the middleware invoked at the /admin URL automatically checks and sets it in the config.
