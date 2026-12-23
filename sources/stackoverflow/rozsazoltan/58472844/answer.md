# Stack Overflow Question 58472844 — Answers

- Question ID: 58472844
- Question title: orderBy not working with as keyword laravel
- Question URL: https://stackoverflow.com/questions/58472844/orderby-not-working-with-as-keyword-laravel
- Question author: mustafabarakat
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76438280
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/58472844/orderby-not-working-with-as-keyword-laravel/76438280#76438280
- Question author: mustafabarakat

### Answer Markdown

### STR_TO_DATE

##### Using
`STR_TO_DATE(string, format)`

##### Analyze your format: `%h:%i %p`
`%h`: 00-12 (hour)
`%i`: 00-59 (minute)
`%p`: AM or PM

##### Result

If want a text-based AM/PM display, it will result in an illegal date format, and you will receive NULL as the result.

### DATE_FORMAT or TIME_FORMAT

##### Using
`DATE_FORMAT(string, format)`

Unlike the previous function, this will return text, but in the desired format: `%h:%i %p`.

##### So what different `01:59 AM` and `01:59 PM`?
If you sort a text character by character in SQL, it will arrange them in the order of each character, so it first checks the first character, then the second, and so on. Based on this, here is an example that gives an illogical sequence:

###### Original
01:59 AM,
03:59 AM,
02:59 AM,
01:59 PM,
03:59 PM,
02:59 PM

###### Result of Order By Asc
01:59 AM,
**01:59 PM**,
02:59 AM,
**02:59 PM**,
03:59 AM,
**03:59 PM**

It is visible that the result is perfect, but logically flawed...

##### Easily Solution 00-23 hour format

If the format doesn't matter, you can use a 00-23 hour format where SQL will perfectly sort the hours.

```sql
DATE_FORMAT(slots.when, "%H:%i")
```
`%h`: 00-23 (hour)
`%i`: 00-59 (minute)

### Correctly Eloquent Query

```php
use Illuminate\Support\Facades\DB;

$slots = Slot::select(
    DB::raw('DATE_FORMAT(slots.when, "%h:%i %p") as timestart'),
    'id',
    'when',
    'end',
    'namePanel',
    'nameNetwork',
    'nameAngel101',
    'nameAngel102',
    'nameAngel103',
    'locationPanel',
    'locationNetwork',
    'locationAngel101',
    'locationAngel102',
    'locationAngel103',
    'day_id',
    'moderator_id',
    'created_at',
    'updated_at'
  )
  ->where('day_id', $day['id'])
  ->orderByRaw('DATE_FORMAT(slots.when, "%H:%i") ASC') // here
  ->get();
```

Since you did not provide a sample of the content in the `when` column, I can only assume that it contains valid dates.
