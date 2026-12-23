# Stack Overflow Question 69490604

- Question ID: 69490604
- Title: Prevents dragging <input type="range"> slider with mouse when selected as text in Chrome
- URL: https://stackoverflow.com/questions/69490604/prevents-dragging-input-type-range-slider-with-mouse-when-selected-as-text-i
- Question author: WillD
- Answer author: rozsazoltan
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Consider the following example as displayed on Windows in the Chrome browser. 

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <input type="range">

<!-- end snippet -->

Select the range slider using one of the following methods:

* **Method #1**: Click inside the code snippet to activate the iframe. Press <kbd>CTRL</kbd><kbd>A</kbd> to select the entire iframe content. Try moving the slider with the mouse.
* **Method #2**: Above the slider, hold down the left mouse button and select the page content down to the bottom of the slider. Release the mouse button. Try moving the slider with the mouse.
* **Method #3**: Click inside the code snippet to activate the iframe. Triple-click on the empty area next to the range slider. Try moving the slider with the mouse.

So, with this methods I can make the range slider stop functioning as expected. It displays a "circle with a line through it" cursor and refuses to allow me to slide the handle to the right or left.

My theory here is that the first actions I take "select" or "highlight" the range selector, as one  would select a section of text in the browser, and then my subsequent attempts to operate the range slider are interpreted as me wanting to drag the selection. 

Is there any work-around or way to avoid this bug?  

So far attempts such as setting CSS `user-select: none;` on the `input[type=range]` element do not work:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    input[type="range"] {
      user-select: none;
    }

<!-- language: lang-html -->

    <input type="range">

<!-- end snippet -->

neither does calling `e.preventDefault()` on the `drag` event:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('input[type="range"]').addEventListener('drag', (e) => {
      e.preventDefault();
    });

<!-- language: lang-html -->

    <input type="range">

<!-- end snippet -->

See effect in GIF:

[![Recording of effect][1]][1]


  [1]: https://i.sstatic.net/F17mR.gif
