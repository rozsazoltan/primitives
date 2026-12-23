# Stack Overflow Question 78309923 — Answers

- Question ID: 78309923
- Question title: Grid in HTML bugging because of <details>
- Question URL: https://stackoverflow.com/questions/78309923/grid-in-html-bugging-because-of-details
- Question author: Jorne
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78310005
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78309923/grid-in-html-bugging-because-of-details/78310005#78310005
- Question author: Jorne

### Answer Markdown

### Solution # 1

Your biggest issue lies in setting the columns via [`grid-area`](https://developer.mozilla.org/en-US/docs/Web/CSS/grid-area). The 4 values correspond to: `row-start`, `column-start`, `row-end`, `column-end`.

Accordingly, all 3 of your columns have a row-start and a row-end values of 1, since they are 1-row grids (btw, flex would be sufficient). Based on the photo, I set up my example.

- Score: column-start and column-end will 1
- Details: column-start and column-end will 2
- Date: column-start and column-end will 3

Additionally, to prevent the row from expanding when the `details` element is expanded, align the items in the row to the [`baseline`](https://developer.mozilla.org/en-US/docs/Web/CSS/align-items).

This just beautifies the code: Use the [`repeat()`](https://developer.mozilla.org/en-US/docs/Web/CSS/repeat) function instead of repeating `1fr`.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    #ScoresList {
      margin: 0 0 0 25px;
    }
    #ScoresList li {
      margin: 20px 0;
    }
    .ScoreItem {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-gap: 5px;
      align-items: baseline;
    }

    .ScoreItem__Score {
      grid-area: 1 / 1 / 1 / 1;
    }
    .ScoreItem__Date {
      grid-area: 1 / 3 / 1 / 3;
    }
    .ScoreItem__Details {
      /*
        row-start: 1
        column-start: 2
        row-end: 1
        column-end: 2
      */
      grid-area: 1 / 2 / 1 / 2;
    }

<!-- language: lang-html -->

    <ol id="ScoresList">
      <li>
        <div class="ScoreItem">
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </div>
      </li>
      <li>
        <div class="ScoreItem">
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </div>
      </li>
    </ol>

<!-- end snippet -->

If I misunderstood the photo and this would be a 2-row grid layout, where 'More Details' is indeed a second row, then consider this example of mine:

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    #ScoresList {
      margin: 0 0 0 25px;
    }
    #ScoresList li {
      margin: 20px 0;
    }
    .ScoreItem {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-gap: 5px;
      align-items: baseline;
    }

    .ScoreItem__Score {
      grid-area: 1 / 1 / 1 / 1;
    }
    .ScoreItem__Date {
      grid-area: 1 / 2 / 1 / 2;
    }
    .ScoreItem__Details {
      /*
        row-start: 2
        column-start: 1
        row-end: 2
        column-end: 2
      */
      grid-area: 2 / 1 / 2 / 2;
      margin: 0 auto; /* or can use text-align: center; */
    }

<!-- language: lang-html -->

    <ol id="ScoresList">
      <li>
        <div class="ScoreItem">
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </div>
      </li>
      <li>
        <div class="ScoreItem">
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </div>
      </li>
    </ol>

<!-- end snippet -->

<br>

### Solution # 2

I think you're just complicating things because of numbering. Assuming you're not statically embedding the data in the code but rather using the results of a query, I would also inject the number via JavaScript into a table. Using a table is by no means outdated for displaying structured data.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    table {
      border-collapse: separate;
      border-spacing: 20px; /* distance between 2 rows */
    }

    tr > td {
      vertical-align: baseline;
    }

<!-- language: lang-html -->

    <table id="ScoresList">
      <tr class="ScoreItem">
        <td>1.</td>
        <td>
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
        </td>
        <td>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </td>
        <td>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
        </td>
      </tr>
      <tr class="ScoreItem">
        <td>2.</td>
        <td>
          <p class="ScoreItem__Score">Score: <span>2500</span></p>
        </td>
        <td>
          <details class="ScoreItem__Details">
            <summary>More details</summary>
            <p>score</p>
            <p>tijd</p>
            <p>aantal fouten</p>
            <p>foutpercentage</p>
            <p>datum</p>
          </details>
        </td>
        <td>
          <p class="ScoreItem__Date">On: <span>25/03/2024</span></p>
        </td>
      </tr>
    </table>

<!-- end snippet -->
