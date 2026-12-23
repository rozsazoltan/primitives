# Stack Overflow Question 77707071

- Question ID: 77707071
- Title: InertiaJS - Vue - Laravel : Utilizing CSS Files
- URL: https://stackoverflow.com/questions/77707071/inertiajs-vue-laravel-utilizing-css-files
- Question author: ahmad kharabsheh
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I needed to use some global css to remove bootstrap button border on focus through all my vue components

```resources/css/app.css```

```
.btn:focus {
    box-shadow: none;
}
```


```resources/views/app.blade.php```

```
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM" crossorigin="anonymous"></script>
    <link rel="stylesheet" href="../css/app.css"> // 404 Not Found
    @vite('resources/js/app.js')
    @inertiaHead
  </head>
  <body>
    @inertia
  </body>
</html>
```

However, ```app.blade.php``` doesn't seem to recognize that ```app.css``` file located in ```resources/css```, as it gives me error in console : ```Failed to load resource: the server responded with a status of 404 (Not Found)```

How to solve that issue ? thanks 
