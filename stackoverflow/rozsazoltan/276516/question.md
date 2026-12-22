# Stack Overflow Question 276516

- Question ID: 276516
- Title: Parsing domain from a URL
- URL: https://stackoverflow.com/questions/276516/parsing-domain-from-a-url
- Question author: zuk1
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I need to build a function which parses the domain from a URL.

So, with 
```none
http://google.com/example/another/path/file.html
```
or
```none
http://www.google.com/example/another/path/file.html
```
it should return `google.com`.


With 
```none
http://google.co.uk/example/another/path/file.html
```
it should return `google.co.uk`.
