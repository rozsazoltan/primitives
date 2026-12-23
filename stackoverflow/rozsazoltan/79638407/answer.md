# Stack Overflow Question 79638407 — Answers

- Question ID: 79638407
- Question title: Laravel Vite + Bootstrap Modal not showing on document load
- Question URL: https://stackoverflow.com/questions/79638407/laravel-vite-bootstrap-modal-not-showing-on-document-load
- Question author: Lourd Nathaniel Gonzalez
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79638423
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79638407/laravel-vite-bootstrap-modal-not-showing-on-document-load/79638423#79638423
- Question author: Lourd Nathaniel Gonzalez

### Answer Markdown

CSS importing is relative if you want to do it based on the path. Since I assume `node_modules` is in the project root alongside resources, you need to go back two folders to reach it.

* [CSS: `@import` syntax when use `url`](https://developer.mozilla.org/en-US/docs/Web/CSS/@import#url) - MDN Docs

**resources\sass\app.scss**
```css
// Variables
@import 'variables';

// Bootstrap
@import '../../node_modules/bootstrap/scss/bootstrap.scss';
@import '../../node_modules/bootstrap-icons/font/bootstrap-icons.css';
@import '../../node_modules/aos/dist/aos.css';
```
