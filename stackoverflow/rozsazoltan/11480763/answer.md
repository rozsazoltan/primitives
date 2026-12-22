# Stack Overflow Question 11480763 — Answers

- Question ID: 11480763
- Question title: How can I get parameters from a URL string?
- Question URL: https://stackoverflow.com/questions/11480763/how-can-i-get-parameters-from-a-url-string
- Question author: Asim Zaidi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79824772
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/11480763/how-can-i-get-parameters-from-a-url-string/79824772#79824772
- Question author: Asim Zaidi

### Answer Markdown

### PHP 8.5 ([`URI`](https://wiki.php.net/rfc/url_parsing_api) with [`parse_str`](https://www.php.net/manual/en/function.parse-str.php))

Starting from PHP 8.5, a new URI Extension will be introduced, the existing `parse_url()` function is still available [but may be deprecated in the future](https://wiki.php.net/rfc/url_parsing_api#future_scope).

* https://www.php.net/releases/8.5/en.php#new-uri-extension
* https://thephp.foundation/blog/2025/10/10/php-85-uri-extension
* https://wiki.php.net/rfc/url_parsing_api

```php
use Uri\Rfc3986\Uri;

// https://example.com/en.php?abc=abc
// NOTE: I replaced the letter "a" with the ASCII code "%61"
//       to better illustrate the difference
//       between getRawQuery and getQuery
$uri = new Uri('https://example.com/en.php?%61bc=%61bc');

$query = $uri->getQuery();
var_dump($query);
// string(7) "abc=abc"

if ($query !== null) {
  parse_str($query, $params);
  var_dump($params);
  // array(1) {
  //   ["abc"] => string(3) "abc"
  // }
}
```

`getRawQuery` returns the raw query (`%61bc=%61bc`), while `getQuery` converts ASCII codes into characters (`abc=abc`).

### PHP 8.4 and older ([`parse_url`](https://www.php.net/manual/en/function.parse-url.php) with [`parse_str`](https://www.php.net/manual/en/function.parse-str.php))

* [Ruel's answer: `parse_url()` with `parse_str()`](https://stackoverflow.com/a/11480852/15167500)
