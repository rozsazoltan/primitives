# Stack Overflow Question 76374947

- Question ID: 76374947
- Title: Laravel orderBy ignores numeric values in ordering data
- URL: https://stackoverflow.com/questions/76374947/laravel-orderby-ignores-numeric-values-in-ordering-data
- Question author: karen
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a column called Class ID and I am trying to sort this column.
It seems to ignore the numbers. I assume because they are strings.

Currently, it looks like this:

    NewSyn - 1 OBSSt
    NewSyn - 1 OBSSt
    NewSyn - 1 OBSSt
    NewSyn - 11 SH-B
    NewSyn - 11 SH-B
    NewSyn - 15 SH-O
    NewSyn - 16 SH-On
    NewSyn - 18 SH-S
    NewSyn - 18 SH-S
    NewSyn - 18 SH-S
    NewSyn - 19 SHS
    NewSyn - 19 SHS
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB

It Should be sorted Alphabetical and using the number so :

    NewSyn - 1 OBSSt
    NewSyn - 1 OBSSt
    NewSyn - 1 OBSSt
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB
    NewSyn - 2 OBSB
    NewSyn - 11 SH-B
    NewSyn - 11 SH-B
    NewSyn - 15 SH-O
    NewSyn - 16 SH-On
    NewSyn - 18 SH-S
    NewSyn - 18 SH-S
    NewSyn - 18 SH-S
    NewSyn - 19 SHS
    NewSyn - 19 SHS

I have tried:

    ->orderBy('case_id', 'ASC')

My Query

    $cases = Classrooms::where('created_date', '>=' , $today)
        ->orderBy('case_id', 'ASC')
        ->get();
