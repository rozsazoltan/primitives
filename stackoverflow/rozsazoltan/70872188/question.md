# Stack Overflow Question 70872188

- Question ID: 70872188
- Title: How can I use negative utility classes like -top-4 when I have a custom prefix defined (e.g., tw-)?
- URL: https://stackoverflow.com/questions/70872188/how-can-i-use-negative-utility-classes-like-top-4-when-i-have-a-custom-prefix-d
- Question author: user18042993
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In my `tailwind.config.js`, I have the following setup:

```js
module.exports = {
  prefix: "tw-",
}
```

However, when I try using `class="tw--top-4"`, it doesn't apply the expected style (`top: -1rem`). I also tried `class="-tw-top-4"` and `class="tw--top-4"`, but neither worked. I understand that normally `-top-4` works without a prefix, but how should I write it when a prefix is configured? What's the correct way to use negative classes with a custom prefix in Tailwind?
