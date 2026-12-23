# Stack Overflow Question 79272010

- Question ID: 79272010
- Title: How to ignore the scrollbar width when set an element's width?
- URL: https://stackoverflow.com/questions/79272010/how-to-ignore-the-scrollbar-width-when-set-an-elements-width
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I found a similar question: [How to ignore a scrollbar width in CSS?](https://stackoverflow.com/q/38780478/15167500), BUT:

* I don't want to hide the scrollbar, I want to "ignore its width".
* I don't want to use JavaScript for the process, only CSS.
* I'm mainly interested in an answer that is not webkit-specific, but works across all browsers. (Or multiple solutions for different browsers could also be considered.)

In the following example, I set the `width` of the div to `100px`. I configured it to ensure it has a scrollbar.
* The expected result is currently: the div will be `100px` wide and will have a scrollbar.
* The actual result: the combined width of the div and the scrollbar is `100px` (now div's width is `85px` instead of expected `100px`).
* The question is, **how can I ignore the width of the scrollbar** when use the `width: 100px;` setting?

[![illustration of result][1]][1]

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    div {
      width: 100px;
      height: 100px;
      overflow: scroll;
      
      /* I know this is not intended for overflow,
         I just want to illustrate that the question is
         about whether there is a similar
         native solution for the scrollbar. */
      box-sizing: content-box;
    }

<!-- language: lang-html -->

    <div>
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </div>

<!-- end snippet -->

Logically, I want to achieve the same result as what `box-sizing` offers, but it only calculates with the `border` and `padding` sizes. Is there already an answer to this question that I just haven't searched for enough?


  [1]: https://i.sstatic.net/ovVYauA4.png
