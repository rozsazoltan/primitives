# Stack Overflow Question 76491891 — Answers

- Question ID: 76491891
- Question title: Laravel - combining multiple vars into single @foreach
- Question URL: https://stackoverflow.com/questions/76491891/laravel-combining-multiple-vars-into-single-foreach
- Question author: John Lyons
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76491958
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76491891/laravel-combining-multiple-vars-into-single-foreach/76491958#76491958
- Question author: John Lyons

### Answer Markdown

### How to use `foreach()` on PHP

The `@foreach` in Laravel, just like the `foreach` function in PHP, accepts an array as an argument. It executes the code written inside it for each element of the array. First with the first element of the array, then the second one, and so on.

```php
$myArray = [1, 2, 3];
foreach ($myArray as $element) {
  echo "$" . $element . ", ";
}

/*
Result:
$1, $2, $3,
*/
```

[More information about PHP `foreach()`](https://www.php.net/manual/en/control-structures.foreach.php)

### How to call foreach with more variable

If you have more variables, you can make new array by there.

```php
$var1 = 1;
$var2 = 2;
$var3 = 3;

$myArray = [$var1, $var2, $var3];
foreach ($myArray as $element) {
  echo "$" . $element . ", ";
}

/*
Result:
$1, $2, $3,
*/
```

### How to call foreach with more `array`

If you have three arrays and you want to merge them, you can use the `array_merge()` function.

```php
$var1 = [1, 2, 3];
$var2 = [4, 5, 6];
$var3 = [7, 8, 9];

$myArray = array_merge($var1, $var2, $var3); // create: [1, 2, 3, 4, 5, 6, 7, 8, 9]
foreach ($myArray as $element) {
  echo "$" . $element . ", ";
}

/*
Result:
$1, $2, $3, $4, $5, $6, $7, $8, $9,
*/
```

### How to call foreach with more `collection` on Laravel

If you're using Laravel and you have collections instead of arrays, you can merge them using the `concat()` method.

```php
$var1 = collect([1, 2, 3]);
$var2 = collect([4, 5, 6]);
$var3 = collect([7, 8, 9]);

$myCollection = $var1->concat($var2)->concat($var3); // create: collect([1, 2, 3, 4, 5, 6, 7, 8, 9])
foreach ($myCollection as $element) {
  echo "$" . $element . ", ";
}

/*
Result:
$1, $2, $3, $4, $5, $6, $7, $8, $9,
*/
```

[More information about Laravel Collection Concat](https://laravel.com/docs/10.x/collections#method-concat)
