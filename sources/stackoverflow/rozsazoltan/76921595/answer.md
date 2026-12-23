# Stack Overflow Question 76921595 — Answers

- Question ID: 76921595
- Question title: how can I move a div when hovering an other div in CSS?
- Question URL: https://stackoverflow.com/questions/76921595/how-can-i-move-a-div-when-hovering-an-other-div-in-css
- Question author: 1ups_
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76921661
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76921595/how-can-i-move-a-div-when-hovering-an-other-div-in-css/76921661#76921661
- Question author: 1ups_

### Answer Markdown

[Adjacent sibling combinator - `+` in CSS](https://developer.mozilla.org/en-US/docs/Web/CSS/Adjacent_sibling_combinator) - MDN Docs

> The adjacent sibling combinator (+) separates two selectors and matches the second element only if it immediately follows the first element, and both are children of the same parent element.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    /* only need the container for testing purposes, to position the two divs next to each other in the center of the screen */
    .container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }

    .divToHover {
      width: 200px;
      height: 200px;
      background-color: lightblue;
      text-align: center;
      line-height: 200px;
    }

    .divToHover:hover {
      background-color: lightgreen;
    }

    .divToMove {
      width: 100px;
      height: 100px;
      background-color: pink;
      transition: transform 0.5s;
    }

    /* when I hover over the .divToHover class, add the styles of the .divToMove class */
    .divToHover:hover + .divToMove {
      transform: translateY(-35%);
    }

<!-- language: lang-html -->

    <div class="container">
      <!-- Hover -->
      <div class="divToHover">
        Hover me!
      </div>
      <!-- Moved -->
      <div class="divToMove">
        Moving Div
      </div>
    </div>

<!-- end snippet -->
