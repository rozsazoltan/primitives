# Stack Overflow Question 58472844

- Question ID: 58472844
- Title: orderBy not working with as keyword laravel
- URL: https://stackoverflow.com/questions/58472844/orderby-not-working-with-as-keyword-laravel
- Question author: mustafabarakat
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using laravel and building a query but orderby isn't working with generate fields in select

    $slots = Slot::select(\DB::raw('STR_TO_DATE(slots.when, "%h:%i %p") as timestart,id, `when`, end, namePanel, nameNetwork, nameAngel101, nameAngel102, nameAngel103, locationPanel, locationNetwork, locationAngel101, locationAngel102, locationAngel103, day_id, moderator_id, created_at, updated_at'))->where('day_id',$day['id'])->orderBy('timestart','ASC')->get();

the result isn't sorted using timestart, tried printing ->toSql(), it looks fine and runs fine in phpmyadmin

any ideas ?
