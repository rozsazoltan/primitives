# Stack Overflow Question 79477732 — Answers

- Question ID: 79477732
- Question title: How to send an array from a text field of HTML form and sum its values?
- Question URL: https://stackoverflow.com/questions/79477732/how-to-send-an-array-from-a-text-field-of-html-form-and-sum-its-values
- Question author: Ben
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79477746
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79477732/how-to-send-an-array-from-a-text-field-of-html-form-and-sum-its-values/79477746#79477746
- Question author: Ben

### Answer Markdown

If you collect these many numbers from somewhere into an array instead of separate variables, there is an array function for it: [`array_sum`](https://www.php.net/manual/en/function.array-sum.php).

```php
$sum = array_sum([
    $t1, $t2, $t3, $t4, $t5, $t6, $t7, $t8, $t9, $t10, $t11, $t12,
    $t13, $t14, $t15, $t16, $t17, $t18, $t19, $t20, $t21, $t22, $t23, $t24
]);

if ($sum == 0) { 
    /* do stuff */ 
}
```
