# Stack Overflow Question 79768068

- Question ID: 79768068
- Title: Populate an array with strings of words where each element is one word less than the previous
- URL: https://stackoverflow.com/questions/79768068/populate-an-array-with-strings-of-words-where-each-element-is-one-word-less-than
- Question author: Itupto Com
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When I run the following code, I'm receiving this output:

    PHP
    PHP What
    PHP What is
    PHP What is PHP

However I want to receive the following output:

    PHP What is PHP
    PHP What is
    PHP What
    PHP

What thing needs to change to extract values from Upper to Lower

```php
<?php
$stringSentence = 'PHP What is PHP';
$stringSentence = preg_replace('/\s+/', ' ', $stringSentence);
$buffer = '';
$count = 1;
$length = strlen($stringSentence);
for ($i = 0; $i < $length; $i++) {
    if ($stringSentence[$i] !== ' ') {
       $buffer .= $stringSentence[$i];
    } else {
        //echo ' ' . $count++ . ' ' . $buffer . '&lt;/br&gt;';
        $pieces = explode(" ", $stringSentence);
        $first_part = implode(" ", array_splice($pieces, 0, $count++));
        echo '' . $first_part . '</br>';
        $buffer = '';
    }
}

$pieces = explode(" ", $stringSentence);
$first_part = implode(" ", array_splice($pieces, 0, $count++));

echo '' . $first_part . '';
```
