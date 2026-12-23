# Stack Overflow Question 76491891

- Question ID: 76491891
- Title: Laravel - combining multiple vars into single @foreach
- URL: https://stackoverflow.com/questions/76491891/laravel-combining-multiple-vars-into-single-foreach
- Question author: John Lyons
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How can I assign multiple $vars into single @foreach?

For example:

    @foreach($var1, $var2, $var3 as $data)
          // Code here
    @endforeach

Edit: I am using Eloquent Model, so if I try and use:

    @foreach(array_merge($var1, $var2, $var3) as $data)

I get array_merge(): Argument #1 must be of type array, Illuminate\Database\Eloquent\Collection given
as an error.
