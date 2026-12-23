# Stack Overflow Question 20103987

- Question ID: 20103987
- Title: Given an array of numeric ranges, find the sum of values from an associative array where the key falls within a range
- URL: https://stackoverflow.com/questions/20103987/given-an-array-of-numeric-ranges-find-the-sum-of-values-from-an-associative-arr
- Question author: YasirPoongadan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

```php
$array = [
  2 => 5,
  8 => 3,
  4 => 7,
  11 => 1,
  9 => 2,
];
```
 
I want the sum of values where the key fits in a specific period like `1-5` or `6-10`.

For my given input, I need this output:

```php
[
    '1-5' => 12, # 5 + 7
    '6-10' => 5, # 3 + 2
]
```
