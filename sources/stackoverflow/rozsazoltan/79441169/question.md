# Stack Overflow Question 79441169

- Question ID: 79441169
- Title: CarbonPeriod returns duplicate week month
- URL: https://stackoverflow.com/questions/79441169/carbonperiod-returns-duplicate-week-month
- Question author: new_bie
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am formatting the dates of all weeks in a date range that exceeds 1 year using `CarbonPeriod`:

```php
$period = CarbonPeriod::create('2024-01-01', '1 week', '2025-01-31');

foreach ($period as $date) {
    echo $date->format('W Y') ."\r\n";
}

dd();
```

But I am not getting my expected result, it is missing `01 2025`.

Instead, it gave me another `01 2024` which is duplicated. That looks wrong to me and I hope someone can explain it.
