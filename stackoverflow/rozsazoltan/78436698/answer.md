# Stack Overflow Question 78436698 — Answers

- Question ID: 78436698
- Question title: How do I put a background image at the very top of the window?
- Question URL: https://stackoverflow.com/questions/78436698/how-do-i-put-a-background-image-at-the-very-top-of-the-window
- Question author: Camille
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78437053
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78436698/how-do-i-put-a-background-image-at-the-very-top-of-the-window/78437053#78437053
- Question author: Camille

### Answer Markdown

### Review your code

If I remove the excess content and focus only on the background image, to prevent stretching the image, I set it to be one screen wide and one screen high. After this adjustment, we still experience margin around the background: this is present on the [original photo](https://i.sstatic.net/7oF46gQe.png) as a 'transparent' area.

[![photo from transparent part][1]][1]

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    body {
      margin: 0; /* Remove default margin from body. */
      height: 200vh; /* Just for test code. */
      background-image: url("https://i.sstatic.net/7oF46gQe.png"); /* The margin you see now is also present on the original image. Check it yourself by opening the image URL in a new tab. */
      background-repeat: no-repeat;
      background-position: top; /* You can place the background image on top like this. */
      background-size: 100%;
      background-color: #205b87; /* Since we don't want to stretch the image, when it ends, we continue with the blue background. I would note that I would initially scale down the background image to include only the white part. */
    }

<!-- end snippet -->

I didn't remove the transparent parts in the review, but if you do that, the criticized 'blue line' will disappear.

In the following example (use smaller photo), however, I have already removed these transparent parts.

### Use smaller background photo

I wouldn't include the blue part in the background, making the image unnecessarily larger. Let's crop out only the white strip for the background image. This way, we reduce/optimize the image size. The remaining area can be filled with a color code.

[![new bg][2]][2]

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    body {
      margin: 0; /* Remove default margin from body. */
      height: 200vh; /* Just for test code. */
      background-image: url("https://i.sstatic.net/JfKr5n32.png");
      background-repeat: no-repeat;
      background-position: top; /* You can place the background image on top like this. */
      background-size: 100%;
      background-color: #205b87;
    }

<!-- end snippet -->

### Use SVG instead of photo

Instead of the newly obtained background image, I would use an SVG. The advantage of SVG is that no matter how much you zoom in, it will always provide a sharp image. You need to implement the white part with SVG and then place it at the top of the page.

### Use HTML elements

Since the distinctive feature of the background is only the protruding white semicircle, it's intriguing to consider implementing this solely using HTML and CSS. There are two parts:

1. a header with a white background color. In this, need a extra div formatted as a white circle with a positioned appropriately.
2. content with a blue background color. (or just set background color to body instead of new div)

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    * {
      --circle-width: 200px;
    }

    body {
      margin: 0;
      height: 200vh;
      background-color: #205b87;
    }

    .header {
      position: relative;
      background-color: white;
      height: 100px;
    }

    .circle {
      position: absolute;
      bottom: calc(var(--circle-width) / 7 * -1);
      left: 10%;
      width: var(--circle-width);
      height: calc(var(--circle-width) / 2);
      background-color: white;
      border-radius: 50%;
      
      /* Can write Logo Content to center of circle */
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .circle::before {
      content: '';
      position: absolute;
      bottom: 0;
      width: 100%;
      height: 100%;
      background-color: transparent;
      border-radius: 50%;
      z-index: -1; /* Background, behind the .circle. */
    }

    .header, .circle::before {
      box-shadow: 0px 10px 20px -5px rgba(0,0,0,0.75);
    }

    /* So the content moves towards the div with the .circle class */
    .content {
      position: absolute;
      inset: 0;
      z-index: 1;
    }

<!-- language: lang-html -->

    <div class="header">
      <div class="circle">
        Logo Content Here
      </div>
      <div class="content">
        Header Content Here
      </div>
    </div>

<!-- end snippet -->

  [1]: https://i.sstatic.net/52pju3HO.png
  [2]: https://i.sstatic.net/JfKr5n32.png
