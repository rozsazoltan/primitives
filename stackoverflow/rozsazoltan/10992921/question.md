# Stack Overflow Question 10992921

- Question ID: 10992921
- Title: How to remove emoji code using JavaScript?
- URL: https://stackoverflow.com/questions/10992921/how-to-remove-emoji-code-using-javascript
- Question author: manraj82
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

How do I remove emoji code using JavaScript? I thought I had taken care of it using the code below, but I still have characters like 🔴.

```js
function removeInvalidChars() {
    return this.replace(/[\uE000-\uF8FF]/g, '');
}
```
