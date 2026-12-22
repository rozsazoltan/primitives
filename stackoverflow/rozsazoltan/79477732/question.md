# Stack Overflow Question 79477732

- Question ID: 79477732
- Title: How to send an array from a text field of HTML form and sum its values?
- URL: https://stackoverflow.com/questions/79477732/how-to-send-an-array-from-a-text-field-of-html-form-and-sum-its-values
- Question author: Ben
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have 24 consecutively numbered variables whose sum I need to evaluate:

    if($t1 + $t2 + $t3 + $t4 + $t5 + $t6
       + $t7 + $t8 + $t9 + $t10 + $t11 + $t12
       + $t13 + $t14 + $t15 + $t16 + $t17 + $t18
       + $t19 + $t20 + $t21 + $t22 + $t23 + $t24
       == 0) { /* do stuff */ }

Is there some way to do this without listing every variable?

The following works but still seems unnecessarily complicated:

    $sum = 0;
    for ($i = 1; $i <= 24; $i++) {
        $sum = $sum + ${"t" . $i};
    }
    if($sum == 0) { /* do stuff */ }
