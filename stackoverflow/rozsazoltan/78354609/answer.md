# Stack Overflow Question 78354609 — Answers

- Question ID: 78354609
- Question title: Using position: sticky to fix an element to the top of its parent container
- Question URL: https://stackoverflow.com/questions/78354609/using-position-sticky-to-fix-an-element-to-the-top-of-its-parent-container
- Question author: user11631308
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78377789
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78354609/using-position-sticky-to-fix-an-element-to-the-top-of-its-parent-container/78377789#78377789
- Question author: user11631308

### Answer Markdown

I modified your CSS code and added comments to explain what and why I included. Here are a few useful readings. It's worth being familiar with each type of position.

- [CSS: position property](https://developer.mozilla.org/en-US/docs/Web/CSS/position) - MDN Docs
- [Position Relative vs Absolute?](https://stackoverflow.com/a/10426566/15167500) - Stack Overflow answer

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    .header {
      display: flex;
      -webkit-box-flex: 1;
      flex-grow: 1;
      margin: 0px 25px;
      height: 64px;
      background-color: blue;
      /* position: fixed; */ /* the issue with 'fixed' is that it doesn't interact with the rest of the page's elements */
      position: sticky; /* in contrast, 'sticky' will keep it at the top of the page, but only when scrolling downwards */
      top: 0px;
      z-index: 999;
      width: 100%;
    }

    .content {
      position: relative; /* for relative elements, you can position children with absolute alignment */
      width: inherit;
      box-sizing: border-box;
    }

    .banner {
      position: absolute; /* so instead of 'sticky', you can align it to the relative parent with 'absolute' */
      top: 0px;
      width: inherit;
      z-index: 100;
      box-sizing: border-box;
      background-color: red;
      width: 100%;
    }

    .form {
      padding-top: 15px;
      padding-left: 24px;
      padding-right: 24px;
      display: flex;
      flex-flow: wrap;
      width: 100%;
      height: 1000px;
      background-color: green;
      z-index: -9;
    }

<!-- language: lang-html -->

    <div class="App">
      <div class="header"></div>
      <div class="content">
        <div class="banner">Hello</div>
        <div class="form"></div>
      </div>
    </div>

<!-- end snippet -->

It's not clear what you want, as you didn't provide a screenshot. If the goal is to always display the header and then the banner below it and then the content below that, then you just need to tweak the top pixels a little.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    .header {
      display: flex;
      -webkit-box-flex: 1;
      flex-grow: 1;
      margin: 0px 25px;
      height: 64px;
      background-color: blue;
      /* position: fixed; */ /* the issue with 'fixed' is that it doesn't interact with the rest of the page's elements */
      position: sticky; /* in contrast, 'sticky' will keep it at the top of the page, but only when scrolling downwards */
      top: 0px;
      z-index: 999;
      width: 100%;
    }

    .content {
      width: inherit;
      box-sizing: border-box;
      background: yellow; /* highlighted it in yellow
                             so you can see that the .banner actually starts from the top of the .content,
                             it's just that the .form doesn't start from the top of the .content
                             because the .banner is there */
    }

    .banner {
      position: sticky;
      top: 64px; /* instead of 0, place it so that it starts below the height of the header. */
      width: inherit;
      z-index: 100;
      box-sizing: border-box;
      background-color: red;
      width: 100%;
    }

    .form {
      padding-top: 15px;
      padding-left: 24px;
      padding-right: 24px;
      display: flex;
      flex-flow: wrap;
      width: 100%;
      height: 1000px;
      background-color: green;
      z-index: -9;
    }

<!-- language: lang-html -->

    <div class="App">
      <div class="header"></div>
      <div class="content">
        <div class="banner">Hello</div>
        <div class="form"></div>
      </div>
    </div>

<!-- end snippet -->
