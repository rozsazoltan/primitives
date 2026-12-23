# Stack Overflow Question 76045698

- Question ID: 76045698
- Title: htaccess Block all the request if request does not contains specific string patterns
- URL: https://stackoverflow.com/questions/76045698/htaccess-block-all-the-request-if-request-does-not-contains-specific-string-patt
- Question author: Asith Abanpola
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a Laravel web site with the localization, for that web site I need to allow the requests with the URL patterns mentioned below.
If not match with this URL pattern, need to navigate to the 404 page.

```
https://www.sampledomain.ch/
https://www.sampledomain.ch/some_text/de
https://www.sampledomain.ch/some_text/it
https://www.sampledomain.ch/some_text/fr
https://www.sampledomain.ch/de
https://www.sampledomain.ch/it
https://www.sampledomain.ch/fr
```

Can anyone guide me to do this by htaccess file?
