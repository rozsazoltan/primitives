# Stack Overflow Question 76385716 — Answers

- Question ID: 76385716
- Question title: Css scaling issue on mobile
- Question URL: https://stackoverflow.com/questions/76385716/css-scaling-issue-on-mobile
- Question author: Edgar Saucedo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76385743
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76385716/css-scaling-issue-on-mobile/76385743#76385743
- Question author: Edgar Saucedo

### Answer Markdown

### Original - Wrong

```html
<meta name="viewport" content="width=device-width  content="width="device-width, initial-scale=1">
```

You declared two attributes:
1. content with `"width=device-width  content="` value
2. width with `"device-width, initial-scale=1"` value

### Solution

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

Need only content declared with `"width=device-width, initial-scale=1"` value.

[How to set viewport?](https://developer.mozilla.org/en-US/docs/Web/HTML/Viewport_meta_tag#viewport_basics)

[Responsive Website](https://www.w3schools.com/html/html_responsive.asp)
