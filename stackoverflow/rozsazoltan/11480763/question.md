# Stack Overflow Question 11480763

- Question ID: 11480763
- Title: How can I get parameters from a URL string?
- URL: https://stackoverflow.com/questions/11480763/how-can-i-get-parameters-from-a-url-string
- Question author: Asim Zaidi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have an HTML form field `$_POST["url"]`, having some URL strings as the value.

Example values are:

<pre>
https://example.com/test/1234?email=xyz@test.com
https://example.com/test/1234?basic=2&email=xyz2@test.com
https://example.com/test/1234?email=xyz3@test.com
https://example.com/test/1234?email=xyz4@test.com&testin=123
https://example.com/test/the-page-here/1234?someurl=key&email=xyz5@test.com
</pre>

etc.

How can I get only the `email` parameter from these URLs/values?

Please note that I am not getting these strings from the browser address bar.
