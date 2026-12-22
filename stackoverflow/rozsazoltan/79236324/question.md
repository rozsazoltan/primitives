# Stack Overflow Question 79236324

- Question ID: 79236324
- Title: Flex Items with Flex Basis Exceeds Bounds of Container
- URL: https://stackoverflow.com/questions/79236324/flex-items-with-flex-basis-exceeds-bounds-of-container
- Question author: Mr.Smithyyy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a container with a variable amount of videos and I want to keep these videos centered in a container with a maximum of 3 videos per row, up to 9 videos (I split them up into pages with JavaScript but the issue is per page) while maintaining an aspect ratio of 16 / 9.

The container that the videos are in is not full screen height. My issue is that the videos exceed the height of the container. Is there a way to keep the videos within the container while maintaining their aspect ratio and keeping 3 per row without setting a height? The width of the videos doesn't matter as long as they all fit within the container.

I've attached a minimal example below to illustrate the issue. I recommend viewing it full screen to more easily see the issue.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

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

    .video {
      position: relative;
      aspect-ratio: 16 / 9;
      flex-basis: 25%;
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
