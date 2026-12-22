# Stack Overflow Question 78565725

- Question ID: 78565725
- Title: Use wildcards to trace an a.href in the querySelectorAll NodeList
- URL: https://stackoverflow.com/questions/78565725/use-wildcards-to-trace-an-a-href-in-the-queryselectorall-nodelist
- Question author: Mediamash
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Let's say that instead of looking at the ID, I want to select all `a.href` elements that contain (a piece of) this example: if `document.url` is `"www.youtube.com"`.

```js
var youtubeID = document.querySelectorAll('.youtubelink');
```

```js
var youtubeDiv = document.querySelectorAll('a[href^="http://www.youtube.com"]');
```
