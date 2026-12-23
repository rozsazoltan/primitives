# Stack Overflow Question 79743215

- Question ID: 79743215
- Title: How to apply border-radius with border-image (gradient border) on a button placed over a gradient/video background
- URL: https://stackoverflow.com/questions/79743215/how-to-apply-border-radius-with-border-image-gradient-border-on-a-button-place
- Question author: Muralikumar J
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

[![enter image description here][1]][1]

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .cta-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 0 32px;
      height: 54px;
      font: normal normal 600 16px/21px "Inter", sans-serif;
      letter-spacing: 0;
      color: #ffffff;
      text-decoration: none;
      margin-block: 40px 0px;

      border: 2px solid transparent;
      border-radius: 32px; /* Rounded corners */
      border-image: linear-gradient(
        90deg,
        #9DFF71,
        #FFD88D,
        #FF76D5,
        #55BEFF
      ) 1;

      background: transparent;
      transition: all 0.3s ease;
    }

    .cta-btn:hover {
      text-decoration: none;
      background: #17303949 0% 0% no-repeat padding-box;
      color: #ffffff;
    }

<!-- language: lang-html -->

    <a href="#" class="cta-btn">
      Gradient border with transparent background
    </a>


<!-- end snippet -->



**What I tried**:

    Using `border-image` with `border-radius`

Using `background-image: linear-gradient(white, white), linear-gradient(to right, green, gold);` for masking

**What I expected:**
The gradient border should respect the rounded corners and still allow the container background (video/gradient) to show through.

**What actually happened:**
The corners remain sharp, and masking with solid colors hides my container background.


  [1]: https://i.sstatic.net/j91BwxFd.png
