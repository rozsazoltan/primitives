# Stack Overflow Question 20103987 — Answers

- Question ID: 20103987
- Question title: Given an array of numeric ranges, find the sum of values from an associative array where the key falls within a range
- Question URL: https://stackoverflow.com/questions/20103987/given-an-array-of-numeric-ranges-find-the-sum-of-values-from-an-associative-arr
- Question author: YasirPoongadan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79408987
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/20103987/given-an-array-of-numeric-ranges-find-the-sum-of-values-from-an-associative-arr/79408987#79408987
- Question author: YasirPoongadan

### Answer Markdown

You can extract the specific keys from an array, and then use `array_sum` to add the extracted values.

```php
$array = [
  2 => 5,
  4 => 1,
  8 => 3,
  9 => 2,
];

// the range() function gives the from-to values
$range = range(1, 5); // [0 => 1, 1 => 2, 2 => 3, 3 => 4, 4 => 5]
// move the 1-2-3-4-5 values to key
$rangeFlip = array_flip($range); // [1 => 0, 2 => 1, 3 => 2, 4 => 3, 5 => 4]
// search for the keys in the $array that match the keys of $rangeFlip
$rangeArray = array_intersect_key($array, $rangeFlip);
/*
[
  2 => 5,
  4 => 1,
]
*/
// sum the values of $rangeArray
$result = array_sum($rangeArray); // 5 + 1 = 6
```

* [`range` - Creates an array containing a range of elements](https://www.php.net/manual/en/function.range.php) - PHP Docs
* [`array_flip` - Exchanges all keys with their associated values in an array](https://www.php.net/manual/en/function.array-flip.php) - PHP Docs
* [`array_intersect_key` - Returns the intersection of arrays based on keys](https://www.php.net/manual/en/function.array-intersect-key.php) - PHP Docs
* [`array_sum` - Calculates the sum of values in an array](https://www.php.net/manual/en/function.array-sum.php) - PHP Docs

```php
$array = [
  2 => 5,
  4 => 1,
  8 => 3,
  9 => 2,
];

$range1 = range(1, 5);  // [1, 2, 3, 4, 5]
$range2 = range(6, 10); // [6, 7, 8, 9, 10]

$result = [];
$result['1-5'] = array_sum(array_intersect_key($array, array_flip($range1)));
$result['6-10'] = array_sum(array_intersect_key($array, array_flip($range2)));
```

* [PHP Playground](https://onlinephp.io/c/206f4)

And then, from the previous logic, we can write our own function that takes the array containing the data and the range to specify which key values we are interested in, from-to.

```php
$array = [
  2 => 5,
  4 => 1,
  8 => 3,
  9 => 2,
];

function array_sum_range($array, $range) {
    return array_sum(array_intersect_key($array, array_flip($range)));
}

$result = [];
$result['1-5'] = array_sum_range($array, range(1, 5));
$result['6-10'] = array_sum_range($array, range(6, 10));
```

* [PHP Playground](https://onlinephp.io/c/04bee)
