# Stack Overflow Question 78309923

- Question ID: 78309923
- Title: Grid in HTML bugging because of <details>
- URL: https://stackoverflow.com/questions/78309923/grid-in-html-bugging-because-of-details
- Question author: Jorne
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want this scores list on my page, started to do the html css about it but already encountered a problem that I cannot find anyone else having. It all works fine until I open the details, then the 2 `<p>` elements above extend down by a lot.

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
        grid-template-rows: 1fr 1fr;
        grid-template-columns: 1fr 1fr;
        grid-gap: 5px;
    }
    .ScoreItem__Score {grid-area: 1 / 1 / 2 / 2;}
    .ScoreItem__Date {grid-area: 1 / 2 / 2 / 3;}
    .ScoreItem__Details {grid-area: 2 / 1 / 3 / 3;}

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
    </ol>


<!-- end snippet -->

### Closed
![Closed](https://i.sstatic.net/NrzGQ.png)

### Opened
![Opened](https://i.sstatic.net/UuVDf.png)
