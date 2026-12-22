# Stack Overflow Question 76013104 — Answers

- Question ID: 76013104
- Question title: separate query return string and digit in Laravel
- Question URL: https://stackoverflow.com/questions/76013104/separate-query-return-string-and-digit-in-laravel
- Question author: Mehdi Bakhtiari
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76014862
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76013104/separate-query-return-string-and-digit-in-laravel/76014862#76014862
- Question author: Mehdi Bakhtiari

### Answer Markdown

## Merge columns of two array

**Starting from PHP 5, it is possible to merge the columns of two associative arrays using the `array_replace_recursive()` function.**

- To achieve this, the result of these two Eloquent queries - Collection class - needs to be converted into an array. --> Can use `toArray()`

```php
$arr1 = BillProduct::select('quantity')->where('bill_id', '=', $bill->id)->get()->toArray();
$arr2 = BillProduct::select('product_id')->where('bill_id', '=', $bill->id)->get()->toArray();

$result = array_replace_recursive($arr1, $arr2);
/*
Result:

[
  ["quantity" => 15, "product_id" => 2],
  ["quantity" => 18, "product_id" => 3],
  ...
]
*/

foreach ($result as $record) {
  $quantity = $record['quantity'];
  $product_id = $record['product_id'];
  // ...
}
```

More information: https://www.php.net/manual/en/function.array-replace-recursive.php
