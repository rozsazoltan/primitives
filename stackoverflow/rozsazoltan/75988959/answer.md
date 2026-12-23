# Stack Overflow Question 75988959 — Answers

- Question ID: 75988959
- Question title: How to determine the best background color for a div that contains an image?
- Question URL: https://stackoverflow.com/questions/75988959/how-to-determine-the-best-background-color-for-a-div-that-contains-an-image
- Question author: Jordy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76013132
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75988959/how-to-determine-the-best-background-color-for-a-div-that-contains-an-image/76013132#76013132
- Question author: Jordy

### Answer Markdown

## 1.) Add shadow

I know it may be a simple and perhaps silly solution, but adding a `drop-shadow` can also help with the problem. Every logo will be visible. Of course, it depends on your website whether this fits into the design.

```css
.magic-image {
  filter: drop-shadow(0px 0px 7px rgba(10, 12, 15, 0.4));
  -webkit-filter: drop-shadow(0px 0px 7px rgba(10, 12, 15, 0.4));
}

@media (prefers-color-scheme: dark) {
  .magic-image {
    filter: drop-shadow(0px 0px 7px rgba(255, 255, 255, 0.4));
    -webkit-filter: drop-shadow(0px 0px 7px rgba(255, 255, 255, 0.4));
  }
}
```

<br>

Added to your example:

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
      filter: drop-shadow(0px 0px 7px rgba(10, 12, 15, 0.4));
      -webkit-filter: drop-shadow(0px 0px 7px rgba(10, 12, 15, 0.4));
    }

    @media (prefers-color-scheme: dark) {

      body,
      .magic-box {
        background-color: #000;
      }

      .magic-image {
        filter: drop-shadow(0px 0px 12px rgba(255, 255, 255, 0.6));
        -webkit-filter: drop-shadow(0px 0px 12px rgba(255, 255, 255, 0.6));
      }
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


## 2.) Use grayscale and/or brightness

On many websites, logos are displayed in black and white for this very reason. Whether this is a good or bad solution depends on your own design. In any case, the idea is there.

By decreasing the brightness, you can make the white parts in the image appear grayer, so that all your images will look perfect on a white background. Grayscale is optional, but for a more consistent look - so that the whitening of elements is not noticeable - I recommend using it.

```css
.magic-image {
  filter: brightness(50%) grayscale(50%);
  -webkit-filter: brightness(50%) grayscale(50%);
}
```

<br>

Added to your example:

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
      filter: brightness(50%) grayscale(50%);
      -webkit-filter: brightness(50%) grayscale(50%);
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
