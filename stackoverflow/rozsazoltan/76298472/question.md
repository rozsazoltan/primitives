# Stack Overflow Question 76298472

- Question ID: 76298472
- Title: How do i get rid of the padding around the widget inside the border?
- URL: https://stackoverflow.com/questions/76298472/how-do-i-get-rid-of-the-padding-around-the-widget-inside-the-border
- Question author: boohoo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown


[![enter image description here](https://i.sstatic.net/lNEwG.png)](https://i.sstatic.net/lNEwG.png)

The first image is what i have and the second is the result i want to accomplish.

[![enter image description here](https://i.sstatic.net/ZDtTS.png)](https://i.sstatic.net/ZDtTS.png)so far ive realised that disabling the two ticks (in the picture above) does the trick but how do write the css code?

Here's the code im currently using to adjust the widget to my liking.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    span[data-pin-log="pinterest"] {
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

    #pinterest [class$=_button] {
      display: none !important;
    }
    #pinterest [class$=_button] {
      display: none !important;
    }
    #pinterest [class$=_hd] {
    display: none !important;
    }
    body > span[data-pin-log="embed_grid"] {
      border: none;
    }

<!-- language: lang-html -->

    <a data-pin-do="embedBoard" data-pin-board-width="350" data-pin-scale-height="500" data-pin-scale-width="130" href="https://www.pinterest.co.uk/toastedmacarons/rich-boys-city-girls/"></a>
    <script async defer src="//assets.pinterest.com/js/pinit.js"></script>

<!-- end snippet -->

If it helps this widget is live on [here](https://toastedmacarons.com/).

I have very limited knowledge on CSS so any help is appreciated. Thank you in advance :))
