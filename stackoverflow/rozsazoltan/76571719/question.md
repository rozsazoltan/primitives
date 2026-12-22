# Stack Overflow Question 76571719

- Question ID: 76571719
- Title: Get a file extension from a image URL?
- URL: https://stackoverflow.com/questions/76571719/get-a-file-extension-from-a-image-url
- Question author: panthro
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I get a random image like this:

```
https://picsum.photos/200/200?random=61081
```

How can I get the image extension? jpg/png etc.?

I've considered this: `$extension = pathinfo($file, PATHINFO_EXTENSION);` but it does not work.


EDIT: `$extension = pathinfo($file, PATHINFO_EXTENSION);` gives an empty string.
