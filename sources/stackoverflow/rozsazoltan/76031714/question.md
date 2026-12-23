# Stack Overflow Question 76031714

- Question ID: 76031714
- Title: Hide the scrollbars and the box shadow in pinterest widget
- URL: https://stackoverflow.com/questions/76031714/hide-the-scrollbars-and-the-box-shadow-in-pinterest-widget
- Question author: boohoo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I tried

```css
#pinterest-container [class$=_img] {
  display: block !important;
  box-shadow: none !important;
  border-radius: 0 !important;  
}

#pinterest-container [class$=_col] {
  padding: 0;
}
```

from this post https://stackoverflow.com/questions/37310156/minimal-pinterest-widget-with-css and a couple other posts but the border (box-shadow) doesn't budge. What can i do? Would changing the color work.

Also I need help with hiding the scroll bar **of the widget** (but still be able to scroll) on all browsers.

I tried this but it removes all scroll bars from the embedded page. I just want to remove the scrollbars of the widget only.

```css
html {
    overflow: scroll;
    overflow-x: hidden;
}
::-webkit-scrollbar {
    width: 0;  /* Remove scrollbar space */
    background: transparent;  /* Optional: just make scrollbar invisible */
}
/* Optional: show position indicator in red */
::-webkit-scrollbar-thumb {
    background: #FF0000;
}
```

I have limited knowledge on CSS  so please help and thank you in advance.
