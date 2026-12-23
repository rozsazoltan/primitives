# Stack Overflow Question 78060217

- Question ID: 78060217
- Title: Change font size of tooltip text in amcharts
- URL: https://stackoverflow.com/questions/78060217/change-font-size-of-tooltip-text-in-amcharts
- Question author: Varun Savaliya
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using [__amCharts__](https://www.amcharts.com/docs/v5/) in my Angular project where I want to change the `font-size` of the tooltip text.

**What I have used(current code):**

```js
const tooltip = am5.Tooltip.new(this.root, {
  getFillFromSprite: false,
  pointerOrientation: 'horizontal',
  tooltipText: 'center',
  labelText: '[#000000]P&L {valueY} \nChange from spot : ({id}%)\nUnderlying: {valueX}',
});

tooltip.get('background')?.setAll({
  fill: am5.color(0xffffff),
  stroke: am5.color(0x6771dc),
  strokeWidth: 1,
  fillOpacity: 0.8,
});
```

I have tried this also...

```js
const tooltip = am5.Tooltip.new(this.root, {
  getFillFromSprite: false,
  pointerOrientation: 'horizontal',
  tooltipText: 'center',
  tooltipHTML: `<span style="font-size:12px;">p&L</span>`,
});
```

However, it's not working, also I am not getting any [__official docs__](https://www.amcharts.com/docs/v5/concepts/common-elements/tooltips/) for changing the font size of the text in `tooltip`.
