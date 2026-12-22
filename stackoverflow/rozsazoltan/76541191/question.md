# Stack Overflow Question 76541191

- Question ID: 76541191
- Title: white-space: nowrap with flex: 1; child width too small to fit text
- URL: https://stackoverflow.com/questions/76541191/white-space-nowrap-with-flex-1-child-width-too-small-to-fit-text
- Question author: bonzo7aab
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I can't find any solution to have 2 same size divs that will fit text inside it in one line. Looks like white-space: nowrap width is not taken into consideration after I set on parent width: fit-content.

They should be as small as possible, always same size, no wrapping text to second line.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    div {
      display: flex;
      width: fit-content;
    }

    .button {
      padding: 10px 20px;
      flex: 1;
      white-space: nowrap;
      min-width: 130px;
      width: fit-content;
    }

    .button1 {
      background: red;
    }

    .button2 {
      background: green;
    }

<!-- language: lang-html -->

    <div>
      <div class="button button1">Short Text</div>
      <div class="button button2">A Long Text Button That Has Greater Width </div>
    </div>

<!-- end snippet -->
