# Stack Overflow Question 76103970 — Answers

- Question ID: 76103970
- Question title: How to use tab characters in html title attributes for tooltips in Chrome
- Question URL: https://stackoverflow.com/questions/76103970/how-to-use-tab-characters-in-html-title-attributes-for-tooltips-in-chrome
- Question author: Joost Molenkamp
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78194008
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76103970/how-to-use-tab-characters-in-html-title-attributes-for-tooltips-in-chrome/78194008#78194008
- Question author: Joost Molenkamp

### Answer Markdown

### Short Answer

In neither browser do you have the ability to modify the appearance.

### Alternative Solution (without extra DOM elements)

However, it is possible to create an alternative without using extra DOM elements.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    /* displaying ::after element on parent element hover event */
    [data-title]:hover:after {
        opacity: 1;
        transition: all 0.1s ease 0.5s;
        visibility: visible;
    }
    /* new tooltip design */
    [data-title]:after {
        content: attr(data-title);
        position: absolute;
        bottom: -1.6em;
        left: 100%;
        z-index: infinite;
        padding: 2px;
        background-color: #f9f9fb;
        border: 1px solid #67676c;
        border-radius: 3px;
        font-size: 12px;
        font-family: sans-serif;
        color: #000;
        white-space: pre; /* you can use tab and line break this way */
        /* default hidden */
        opacity: 0;
        visibility: hidden;
    }
    /* the parent element needs to be relative so that we can position the after element absolutely relative to it */
    [data-title] {
        position: relative;
    }


<!-- language: lang-html -->

    <div data-title="X&#9;X&#10;&#9;X" style="width:50px;height:50px;background:yellow;"></div>

<!-- end snippet -->

Note: If it's important that it doesn't have a fixed position, you can query the mouse position in JavaScript. You need to pass this to a CSS variable, for example, with names like mouse-x and mouse-y, which you can refer to in other parts of the CSS.
