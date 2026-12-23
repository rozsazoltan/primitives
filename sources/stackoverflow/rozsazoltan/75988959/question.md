# Stack Overflow Question 75988959

- Question ID: 75988959
- Title: How to determine the best background color for a div that contains an image?
- URL: https://stackoverflow.com/questions/75988959/how-to-determine-the-best-background-color-for-a-div-that-contains-an-image
- Question author: Jordy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a few logos in my image assets. These logos will be imported into [this website](https://tv.jordkris.com/). Each logo has a random color (can be white, black, gray, red, blue, green, etc.) and has a transparent background. For example:

[![white logo][1]][1]
[![black logo][2]][2]
[![gray logo][3]][3]

The code below will be applied to display the logo on the website page:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .magic-box {
        width: 200px;
        height: 100px;
        border: 1px solid black;
        position: relative;
        border-radius: 20px;
        background-color: white; /* can be changed */
    }

    .magic-image {
        max-height: 100%;
        max-width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
    }

    .images {
      display: flex;
    }

<!-- language: lang-html -->

    <div class="images">
      <div class="magic-box">
        <img src="https://i.sstatic.net/b7yHv.png" class="magic-image" />
      </div>
      <div class="magic-box">
        <img src="https://i.sstatic.net/IhCH1.png" class="magic-image" />
      </div>
      <div class="magic-box">
        <img src="https://i.sstatic.net/tYjdM.png" class="magic-image" />
      </div>
    </div>

<!-- end snippet -->

The problem is when I make the background color of `.magic-box` white, then the white logo doesn't show up. When the background color is set to black, the black logo is not visible, and so on.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .magic-box {
        width: 200px;
        height: 100px;
        border: 1px solid black;
        position: relative;
        border-radius: 20px;
        background-color: black; /* can be changed */ 
    }

    .magic-image {
        max-height: 100%;
        max-width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
    }

    .images {
      display: flex;
    }

<!-- language: lang-html -->

    <div class="images">
      <div class="magic-box">
        <img src="https://i.sstatic.net/b7yHv.png" class="magic-image" />
      </div>
      <div class="magic-box">
        <img src="https://i.sstatic.net/IhCH1.png" class="magic-image" />
      </div>
      <div class="magic-box">
        <img src="https://i.sstatic.net/tYjdM.png" class="magic-image" />
      </div>
    </div>

<!-- end snippet -->

How to determine the most appropriate `background-color` to be applied to every `.magic-box` element programmatically?

> *Note: Background color can be different for each image*

  [1]: https://i.sstatic.net/b7yHv.png
  [2]: https://i.sstatic.net/IhCH1.png
  [3]: https://i.sstatic.net/tYjdM.png
