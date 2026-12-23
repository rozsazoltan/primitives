# Stack Overflow Question 76103970

- Question ID: 76103970
- Title: How to use tab characters in html title attributes for tooltips in Chrome
- URL: https://stackoverflow.com/questions/76103970/how-to-use-tab-characters-in-html-title-attributes-for-tooltips-in-chrome
- Question author: Joost Molenkamp
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using tab characters in a HTML title attribute for display in a tooltip, which works as I expected in Firefox (112.0.2). In Chrome (112.0.5615.138) however, this is not the case, it seems to replace tabs with spaces (or something alike), causing text to not align on different lines.

[JSFiddle](https://jsfiddle.net/yjtbcgv8/13/)

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <div title="X&#9;X&#10;&#9;X" style="width:50px;height:50px;background:yellow;"></div>

<!-- end snippet -->

| Chrome | Firefox |
|:--:|:--:|
| [![Chrome](https://i.sstatic.net/MvryH.png)](https://i.sstatic.net/MvryH.png) | [![Firefox](https://i.sstatic.net/tt4uI.png)](https://i.sstatic.net/tt4uI.png) |

I have found this [SO answer](https://stackoverflow.com/a/39593467/14379203) which shows use of the tab character, but this only applies when the tab characters are at the start of a line.

Is it possible, without resorting to custom tooltip elements, to display the Chrome tooltip like the Firefox one?<br/>
The title attribute specification does not say anything about tab characters (as far as I can see), so I am guessing that I am out of luck...
