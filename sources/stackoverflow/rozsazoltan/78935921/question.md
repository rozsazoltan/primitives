# Stack Overflow Question 78935921

- Question ID: 78935921
- Title: In printed view does not apply responsive styles
- URL: https://stackoverflow.com/questions/78935921/in-printed-view-does-not-apply-responsive-styles
- Question author: Farhan Ali
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

When the user visits the page with a device with screen size larger than `lg`. They won't see the text `hello`. However, if the user tries to print the page, the print still includes the text `Hello`. The issue is caused when we use the responsive style prefixes like `lg:`.

```html
<p class="lg:hidden">
  Hello
</p>
```
