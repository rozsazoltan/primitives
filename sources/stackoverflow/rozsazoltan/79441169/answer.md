# Stack Overflow Question 79441169 — Answers

- Question ID: 79441169
- Question title: CarbonPeriod returns duplicate week month
- Question URL: https://stackoverflow.com/questions/79441169/carbonperiod-returns-duplicate-week-month
- Question author: new_bie
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79441190
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79441169/carbonperiod-returns-duplicate-week-month/79441190#79441190
- Question author: new_bie

### Answer Markdown

If we look at the calendar, we can see that December 30 and 31, 2024, technically belong to the first week of 2025. However, if you divide the dates by year and week, you will get the wrong result because the last week of 2024 is 01. If I display this in the `W Y` format, it will show `01 2024`, but it should have been `01 2025` in the `W o` format.

* [`date_format`](https://www.php.net/manual/en/datetime.format.php) - PHP Manual

> `Y`: A full numeric representation of a year, at least 4 digits, with - for years BCE.
>
> `o`: ISO 8601 week-numbering year. This has the same value as Y, except that if the ISO week number (W) belongs to the previous or next year, that year is used instead.

```php
$date->format('W o');
```

* [PHP Playground](https://onlinephp.io/c/0d4dbb)
* [Laravel Playground](https://laravelplayground.com/#/snippets/3c293d3c-28a9-4686-8aa1-fc943018f3c8)

There is a calculation format where the first and last weeks of the year are combined. The WY format does exactly this, adding the December 30 and 31 dates to the first week of the current year (since only two days are missing from that week). In some cases, this is a favorable result, while in others, it is not.
