# Stack Overflow Question 76071657 — Answers

- Question ID: 76071657
- Question title: Skip first few items in ul
- Question URL: https://stackoverflow.com/questions/76071657/skip-first-few-items-in-ul
- Question author: Boq7
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76071761
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76071657/skip-first-few-items-in-ul/76071761#76071761
- Question author: Boq7

### Answer Markdown

The `divide-y` class should always be associated with the parent element. The purpose of the class is to place a **`border`** between child elements that appears **as a visual `divider`**.

**If you don't want to see the divider on the first 3 elements, simply disable the border.**

```css
ul {
  @apply divide-y;
}
ul > li:nth-child(-n + 3) {
  @apply border-none;
}
```

<!-- begin snippet: js hide: true console: false babel: false -->

<!-- language: lang-html -->

    <style type="text/tailwindcss">
      ul {
        @apply divide-y;
      }
      ul > li:nth-child(-n + 3) {
        @apply border-none;
      }
    </style>

    <ul>
       <li>NO divider here</li>
       <li>NO divider here</li>
       <li>NO divider here</li>
       <li>YES divider</li>
       <li>YES divider</li>
       <li>YES divider</li>
       <li>YES divider</li>
       <li>YES divider</li>
    </ul>

    <script src="https://cdn.tailwindcss.com"></script>

<!-- end snippet -->
