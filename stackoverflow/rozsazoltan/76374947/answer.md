# Stack Overflow Question 76374947 — Answers

- Question ID: 76374947
- Question title: Laravel orderBy ignores numeric values in ordering data
- Question URL: https://stackoverflow.com/questions/76374947/laravel-orderby-ignores-numeric-values-in-ordering-data
- Question author: karen
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76375576
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76374947/laravel-orderby-ignores-numeric-values-in-ordering-data/76375576#76375576
- Question author: karen

### Answer Markdown

Laravel correctly follows your instructions, as you want to sort a text based on its default logic of character-by-character comparison. Therefore, the result, although not what you intended, is still correct!

If you want to set a custom sort order, the best solution in my opinion is to divide the column into three parts. (Assuming the syntax is: text - number text.)

```php

// Example
/*
N... - 1 O...
N... - 11 O...
A... - 11 O...
N... - 2 S...
N... - 11 A...
*/
```

##### 1.) Order By Text before the number

```php
orderByRaw("SUBSTRING_INDEX(your_column_name, ' ', 1) ASC")

// Result from Example
/*
A... - 11 O... // changed (move to here)
N... - 1 O...
N... - 11 O...
               // changed (moved from here)
N... - 2 S...
N... - 11 A...
*/
```

```SQL
SELECT SUBSTRING_INDEX('NewSyn - 2 SH-On', ' ', 1);

# Result: "NewSyn"
```

##### 2.) Order By Number

```php
orderByRaw("CAST(SUBSTRING_INDEX(SUBSTRING_INDEX(your_column_name, ' ', -1), ' ', 1) AS UNSIGNED) ASC")

// Result from 1st orderBy
/*
A... - 11 O...
N... - 1 O...
N... - 2 S... // changed
N... - 11 O... // changed
N... - 11 A...
*/
```

```SQL
SELECT CAST(SUBSTRING_INDEX(SUBSTRING_INDEX('NewSyn - 2 SH-On', ' - ', -1), ' ', 1) AS UNSIGNED);

# Result: 2
```

##### 3.) Order By Text after the number

```php
orderByRaw("SUBSTRING_INDEX(your_column_name, ' ', -1) ASC")

// Result from 2nd orderBy
/*
A... - 11 O...
N... - 1 O...
N... - 2 S...
N... - 11 A... // changed
N... - 11 O... // changed
*/
```

```SQL
SELECT SUBSTRING_INDEX('NewSyn - 2 SH-On', ' ', -1);

# Result: "SH-On"
```

### Summary

```php
YourModel::orderByRaw("SUBSTRING_INDEX(case_id, ' ', 1) ASC")
     ->orderByRaw("CAST(SUBSTRING_INDEX(SUBSTRING_INDEX(case_id, ' ', -1), ' ', 1) AS UNSIGNED) ASC")
     ->orderByRaw("SUBSTRING_INDEX(case_id, ' ', -1) ASC")
     ->get();
```

Laravel performs the sorting in the order you request, so if you only need to pay attention to the number and the text after it, you can achieve the task by using the 2nd and 3rd code snippets (omitting the 1st one). It depends on the requirements of your project and what you need.

The key point is that we have the ability to manipulate complex columns using SQL code. We can pass column manipulations with SQL code to functions known as "RAW" functions, such as selectRaw, whereRaw, orderByRaw, etc.

It is of utmost importance to handle user input in a secure manner to prevent direct passing of SQL code. That's why there is a separated approach to handle this. The simple select, where, orderBy, and other functions will not accept SQL code in any way, but the RAW functions will. In my solution, I used 3 consecutive RAW functions, splitting the text into 3 parts, allowing me to sort each part separately as if they were from 3 different columns.

[What is "SUBSTRING_INDEX" function?](https://www.w3schools.com/sql/func_mysql_substring_index.asp)

[What is "CAST" function?](https://www.w3schools.com/sql/func_mysql_cast.asp)

[How to can use SQL functions in your Laravel query?](https://laravel.com/docs/10.x/queries#raw-methods)
