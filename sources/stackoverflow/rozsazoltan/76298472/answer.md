# Stack Overflow Question 76298472 — Answers

- Question ID: 76298472
- Question title: How do i get rid of the padding around the widget inside the border?
- Question URL: https://stackoverflow.com/questions/76298472/how-do-i-get-rid-of-the-padding-around-the-widget-inside-the-border
- Question author: boohoo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76300186
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76298472/how-do-i-get-rid-of-the-padding-around-the-widget-inside-the-border/76300186#76300186
- Question author: boohoo

### Answer Markdown

Follow my css code:

```css
/* Remove scrollbar */
body > span[data-pin-log="embed_grid"] > span[data-pin-log="embed_grid"] {
    overflow: scroll;
    overflow-x: hidden;
}
body > span[data-pin-log="embed_grid"] > span[data-pin-log="embed_grid"]::-webkit-scrollbar {
    width: 0;  /* Remove scrollbar space */
}

/* Remove border */
body > span[data-pin-log="embed_grid"] {
  border: none;
  padding: 0 !important;
}

/* Remove padding */
body > span[data-pin-log="embed_grid"] > span[data-pin-log="embed_grid"] {
  padding: 0;
}

/* Hide header (pinterest logo) */
body > span[data-pin-log="embed_grid"] > span[data-pin-log="embed_grid"]:first-child {
  display: none;
}

/* Hide follow button */
body > span[data-pin-log="embed_grid"] > span[data-pin-log="embed_user_ft"]:last-child {
  display: none;
}
```

[Full example on Codepen](https://codepen.io/mastersystem321/pen/PoyzGoe)
