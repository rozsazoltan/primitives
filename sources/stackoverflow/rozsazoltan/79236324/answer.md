# Stack Overflow Question 79236324 — Answers

- Question ID: 79236324
- Question title: Flex Items with Flex Basis Exceeds Bounds of Container
- Question URL: https://stackoverflow.com/questions/79236324/flex-items-with-flex-basis-exceeds-bounds-of-container
- Question author: Mr.Smithyyy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79244611
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79236324/flex-items-with-flex-basis-exceeds-bounds-of-container/79244611#79244611
- Question author: Mr.Smithyyy

### Answer Markdown

The problem arises from the fact that the height of flex containers cannot be defined in CSS. By setting the `flex-basis to 25%`, we can make a flex child (`.item`) take up `1/3` of the container's width.

### Solution #1: sub-child

However, this causes the element to overflow the container if it tries to maintain the 16/9 aspect ratio. To overcome this, a child element (`.item > .video`) is needed, which will be the actual video.

We also set the aspect ratio for this element, take the height as 100% (since the flex child already has a known height of 100%), and center it (I marked it with green).

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    html, body {
      width: 100%;
      height: 100%;
      padding: 0;
      margin: 0;
    }

    .page {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      align-content: center;
      width: 100%;
      height: 100%;
      background-color: #f0f0f0;
    }

    .container {
      height: calc(100% - 12rem);
      display: flex;
      align-items: center;
      justify-content: center;
      align-content: center;
      flex-wrap: wrap;
      row-gap: 12px;
      column-gap: 12px;
      width: 100%;
      background-color: #444;
    }

    /* Container Child */
    .item {
      flex-basis: 25%;
      max-height: calc((100% - 2 * 12px) / 3);
      aspect-ratio: 16 / 9;
      background-color: gray;
    }

    /* Really video element (sub-child) */
    .video {
      max-height: 100%;
      aspect-ratio: 16 / 9;
      background-color: green;
      margin: 0 auto;
    }

<!-- language: lang-html -->

    <div class="page">
      <div class="container">
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
      </div>
    </div>

<!-- end snippet -->

[![Green element is your 16/9 video element][1]][1]
[![Green element without gray bacgkround][2]][2]


The appearance can be further improved by aligning the videos in the left column to the right instead of the center. The videos in the right column can be aligned to the left. This way, it will appear as if there is a 12px gap between the videos. The gap between the columns will still be slightly larger due to the middle video, but it's almost correct now.

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    html, body {
      width: 100%;
      height: 100%;
      padding: 0;
      margin: 0;
    }

    .page {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      align-content: center;
      width: 100%;
      height: 100%;
      background-color: #f0f0f0;
    }

    .container {
      height: calc(100% - 12rem);
      display: flex;
      align-items: center;
      justify-content: center;
      align-content: center;
      flex-wrap: wrap;
      row-gap: 12px;
      column-gap: 12px;
      width: 100%;
      background-color: #444;
    }

    /* Container Child */
    .item {
      flex-basis: 25%;
      max-height: calc((100% - 2 * 12px) / 3);
      aspect-ratio: 16 / 9;
      background-color: gray;
    }

    /* Really video element (sub-child) */
    .video {
      max-height: 100%;
      aspect-ratio: 16 / 9;
      background-color: green;
    }

    /* Left column: Align video to the right (1., 4., 7.) */
    .container .item:nth-child(3n + 1) .video {
      margin-left: auto;
    }

    /* Center column: Align video to the center (2., 5., 8.) */
    .container .item:nth-child(3n - 1) .video {
      margin: 0 auto;
    }

    /* Right column: Align video to the left (3., 6., 9.) */
    .container .item:nth-child(3n + 2) .video {
      margin-right: auto;
    }

<!-- language: lang-html -->

    <div class="page">
      <div class="container">
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
          <div class="item">
             <div class="video"></div>
          </div>
      </div>
    </div>

<!-- end snippet -->

[![Better aligned green videos][3]][3]
[![Better aligned green videos without gray bg][4]][4]

### Solution #2: aspect-ratio to container

You have the option to adjust the size of the flex container to the correct `aspect-ratio`, so that the three items displayed with a `flex-basis: 25%` will have a perfect ratio.

Of course, in this case, you might need an extra element to set the background to 100% width, if necessary.

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    html, body {
      width: 100%;
      height: 100%;
      padding: 0;
      margin: 0;
    }

    .page {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      align-content: center;
      width: 100%;
      height: 100%;
      background-color: #f0f0f0;
    }

    .container {
      height: calc(100% - 12rem);
      display: flex;
      align-items: center;
      justify-content: center;
      align-content: center;
      flex-wrap: wrap;
      row-gap: 12px;
      column-gap: 12px;
      /* width: 100%; */
      aspect-ratio: 16 / 9; /* instead of width */
      background-color: #444;
    }

    .video {
      flex-basis: 25%;
      aspect-ratio: 16 / 9;
      background-color: gray;
    }

<!-- language: lang-html -->

    <div class="page">
      <div class="container">
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
      </div>
    </div>

<!-- end snippet -->

[![Solution #2 with a smaller container width][5]][5]

You can achieve a better result: 0px gap + 6px border for the video elements

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    html, body {
      width: 100%;
      height: 100%;
      padding: 0;
      margin: 0;
    }

    .page {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      align-content: center;
      width: 100%;
      height: 100%;
      background-color: #f0f0f0;
    }

    .container {
      height: calc(100% - 12rem);
      display: flex;
      align-items: center;
      justify-content: center;
      align-content: center;
      flex-wrap: wrap;
      /* padding: 6px; */ /* And 6px padding for the container to maintain a 12px distance at the edges; but this will increase the container's height */
      /* width: 100%; */
      aspect-ratio: 16 / 9; /* instead of width */
      background-color: #444;
    }

    .video {
      flex-basis: calc(100% / 3);
      aspect-ratio: 16 / 9;
      
      /* instead of gap, can use border with border-box */
      border: solid #444 6px;
      box-sizing: border-box;
      
      background-color: gray;
    }

<!-- language: lang-html -->

    <div class="page">
      <div class="container">
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
          <div class="video"></div>
      </div>
    </div>

<!-- end snippet -->

[![Better container width + border instead of gap][6]][6]

### Solution #3: Grid (Recommended)

If you need a fixed 3x3 mosaic, just use a grid. Flex is typically suited for a single row or column, not for neat grid layouts.

  [1]: https://i.sstatic.net/YyGn5ex7.png
  [2]: https://i.sstatic.net/JpFj0Sw2.png
  [3]: https://i.sstatic.net/A2YNL7v8.png
  [4]: https://i.sstatic.net/oJOSsDQA.png
  [5]: https://i.sstatic.net/yrSa3Gf0.png
  [6]: https://i.sstatic.net/JfpExWg2.png
