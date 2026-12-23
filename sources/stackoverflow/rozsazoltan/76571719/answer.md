# Stack Overflow Question 76571719 — Answers

- Question ID: 76571719
- Question title: Get a file extension from a image URL?
- Question URL: https://stackoverflow.com/questions/76571719/get-a-file-extension-from-a-image-url
- Question author: panthro
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76571757
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76571719/get-a-file-extension-from-a-image-url/76571757#76571757
- Question author: panthro

### Answer Markdown

The link is just a generated path, not the actual file path. In such cases, the response should include the type of the received content, such as JSON, image, etc.

**You can read this using the [`get_headers()`](https://www.php.net/manual/en/function.get-headers.php) function.**

```php
$imageUrl = 'https://picsum.photos/200/200?random=61081';

$headers = get_headers($imageUrl, true); // data from response

$extension = 'undefined';
$contentType = $headers['Content-Type']; // response type

// if image/jpeg, then extension is .jpg
if ($contentType === 'image/jpeg') {
    $extension = 'jpg';
}

// ...
```

### More information

[`get_headers()`](https://www.php.net/manual/en/function.get-headers.php) - PHP Docs (with example output, where can found `Content-Type`)<br>
[What is `Content-Type`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type) - MDN Docs (this value is always `MIME type`)<br>
[What is `MIME type`](https://developer.mozilla.org/en-US/docs/Glossary/MIME_type) - MDN Docs<br>
[List of MIME types](https://www.iana.org/assignments/media-types/media-types.xhtml) - iana.org

**[How to get File-Extension from MIME-Type](https://stackoverflow.com/a/53662733/15167500) - StackOverflow Answer**
