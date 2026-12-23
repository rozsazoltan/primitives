# Stack Overflow Question 76031714 — Answers

- Question ID: 76031714
- Question title: Hide the scrollbars and the box shadow in pinterest widget
- Question URL: https://stackoverflow.com/questions/76031714/hide-the-scrollbars-and-the-box-shadow-in-pinterest-widget
- Question author: boohoo
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76033354
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76031714/hide-the-scrollbars-and-the-box-shadow-in-pinterest-widget/76033354#76033354
- Question author: boohoo

### Answer Markdown

## Scrollbar

In your solution, you removed the scrolling option from all `html` elements, which is not what you need. Within the `iframe`, you need to find the element that has a scroll bar within the `pinterest widget`. This element is a `span`. Let's see how to distinguish it from other spans. It has a special attribute that I believe is only found in the pinterest widget: "data-pin-log."

[![scrollbar in pinterest widget][1]][1]

Using this, I removed the scroll bar exclusively from the `pinterest widget`:
```css
span[data-pin-log="embed_grid"] {
    overflow: scroll;
    overflow-x: hidden;
}
span[data-pin-log="embed_grid"]::-webkit-scrollbar {
    width: 0;  /* Remove scrollbar space */
    background: transparent;  /* Optional: just make scrollbar invisible */
}
/* Optional: show position indicator in red */
span[data-pin-log="embed_grid"]::-webkit-scrollbar-thumb {
    background: #FF0000;
}
```

[Show example in codepen](https://codepen.io/mastersystem321/pen/PoyzGoe)


## BoxShadow (?) --> maybe Border?

Without an example code, I don't know what `box-shadow` is being referred to. The widget has a visible `border` around it. I created an image of it and removed it using a similar method as above.

[![border in pinterest widget][2]][2]

Unfortunately, this removes the border from all Pinterest spans undesirably:
```css
span[data-pin-log="embed_grid"] {
  border: none;
}
```

To precisely remove it only from the outer container, a more specific CSS selector is needed:
```css
body > span[data-pin-log="embed_grid"] {
  border: none;
}
```


  [1]: https://i.sstatic.net/Z9tCr.png
  [2]: https://i.sstatic.net/cnsNl.png
