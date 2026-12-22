# Stack Overflow Question 276516 — Answers

- Question ID: 276516
- Question title: Parsing domain from a URL
- Question URL: https://stackoverflow.com/questions/276516/parsing-domain-from-a-url
- Question author: zuk1
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79824784
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/276516/parsing-domain-from-a-url/79824784#79824784
- Question author: zuk1

### Answer Markdown

### PHP 8.5 ([`URI`](https://wiki.php.net/rfc/url_parsing_api))

Starting from PHP 8.5, a new URI Extension will be introduced, the existing `parse_url()` function is still available [but may be deprecated in the future](https://wiki.php.net/rfc/url_parsing_api#future_scope).

* https://www.php.net/releases/8.5/en.php#new-uri-extension
* https://thephp.foundation/blog/2025/10/10/php-85-uri-extension
* https://wiki.php.net/rfc/url_parsing_api

```php
use Uri\Rfc3986\Uri;

$uri = new Uri('http://google.com/example');

$host = $uri->getHost();

var_dump($host);
// string(10) "google.com"
```

### PHP 8.4 and older ([`parse_url`](https://www.php.net/manual/en/function.parse-url.php))

* [Owen's answer: `parse_url()`](https://stackoverflow.com/a/276525/15167500)
