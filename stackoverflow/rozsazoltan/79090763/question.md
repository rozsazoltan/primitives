# Stack Overflow Question 79090763

- Question ID: 79090763
- Title: Get the nullable property of a column using Laravel Schema
- URL: https://stackoverflow.com/questions/79090763/get-the-nullable-property-of-a-column-using-laravel-schema
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Up until Laravel version 10.x, many queries were supplemented with Doctrine DBAL. Starting from Laravel 11, [these have been deprecated](https://laravel.com/docs/11.x/upgrade#doctrine-dbal-removal).

I could easily get column's `nullable` property using Doctrine DBAL by calling the [`Column.getNotNull()`](https://github.com/doctrine/dbal/blob/220aec46be990c0900826e29d9e3faa53bfbf70a/src/Schema/Column.php#L182) function. I know I can run my own SQL query for the information; I just want to make sure there is a native alternative to this function that is no longer usable without Doctrine DBAL.

How can I determine whether a column is nullable (or other properties) using only Schema?
