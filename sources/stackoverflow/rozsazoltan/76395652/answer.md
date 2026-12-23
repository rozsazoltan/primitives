# Stack Overflow Question 76395652 — Answers

- Question ID: 76395652
- Question title: Why canvas is not the size that I declared it
- Question URL: https://stackoverflow.com/questions/76395652/why-canvas-is-not-the-size-that-i-declared-it
- Question author: Chris Costa
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76395688
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76395652/why-canvas-is-not-the-size-that-i-declared-it/76395688#76395688
- Question author: Chris Costa

### Answer Markdown

The actual size of the canvas can be determined using the `width` and `height` attributes. **The displayed size, on the other hand, is defined using the width and height properties within the `style` attribute.**

### Example

The drawing size will be 1000px (by width) x 1000px (by height). The displayed size, on the other hand, will be 200px (by style.width) x 200px (by style.height) based on the style.

```html
<div>
  <canvas id="timeSpentChart" width="1000" height="1000" style="width: 200px; height: 200px;"></canvas>
</div>
```

### Summary

The larger the drawing size, the more pixels the canvas will consist of. Using the style attribute, similar to any other HTML element, we can only set the display dimensions of the rendered canvas. Therefore, in many cases, it is pointless to set a larger drawing size than its display size.
