# Stack Overflow Question 79742840 — Answers

- Question ID: 79742840
- Question title: Cursor design change not working in divs or buttons
- Question URL: https://stackoverflow.com/questions/79742840/cursor-design-change-not-working-in-divs-or-buttons
- Question author: Yush Shrestha
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743165
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79742840/cursor-design-change-not-working-in-divs-or-buttons/79743165#79743165
- Question author: Yush Shrestha

### Answer Markdown

Since TailwindCSS generates the expected CSS code perfectly, the issue is that the expected CSS code itself does not work properly. The expected CSS code is correct:

**Input**
```html
<div class="cursor-pointer">...</div>
```

**Generated CSS** (check yourself: [Playground](https://play.tailwindcss.com/qc6rXHKFgK))
```css
.cursor-pointer {
  cursor: pointer;
}
```

Since the syntax is correct and other overrides can be ruled out, the only remaining explanation is: a browser bug.

Some external sources mentioning a similar browser bug in Safari:
* https://discussions.apple.com/thread/250283073?sortBy=rank
* https://www.reddit.com/r/osx/comments/b9fc3x/safari_cursor_not_changing_to_a_hand
* https://forums.macrumors.com/threads/mouse-pointer-not-changing-to-hand-or-text-cursor-macos-14-2.2415236/
* https://www.reddit.com/r/webdev/comments/1fj36kf/comment/mnrz3ad (latest? 4 months ago)
