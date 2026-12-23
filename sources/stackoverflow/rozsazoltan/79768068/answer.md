# Stack Overflow Question 79768068 — Answers

- Question ID: 79768068
- Question title: Populate an array with strings of words where each element is one word less than the previous
- Question URL: https://stackoverflow.com/questions/79768068/populate-an-array-with-strings-of-words-where-each-element-is-one-word-less-than
- Question author: Itupto Com
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79768076
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79768068/populate-an-array-with-strings-of-words-where-each-element-is-one-word-less-than/79768076#79768076
- Question author: Itupto Com

### Answer Markdown

Here, based on the `$words` array, I can determine how many words I have in `$total`. Then, by decreasing `$total`, I keep slicing the array from index 0 up to the `$i` element, and join the words together with spaces.

```php
<?php

$stringSentence = 'PHP What is the best way to get the first 5 words of a str?';
$words = explode(" ", $stringSentence);
$total = count($words);

for ($i = $total; $i > 0; $i--) {
    echo implode(" ", array_slice($words, 0, $i)) . PHP_EOL;
}
```

* [PHP playground](https://onlinephp.io/c/cd9b4)
