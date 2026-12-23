# Stack Overflow Question 79743215 — Answers

- Question ID: 79743215
- Question title: How to apply border-radius with border-image (gradient border) on a button placed over a gradient/video background
- Question URL: https://stackoverflow.com/questions/79743215/how-to-apply-border-radius-with-border-image-gradient-border-on-a-button-place
- Question author: Muralikumar J
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79743268
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79743215/how-to-apply-border-radius-with-border-image-gradient-border-on-a-button-place/79743268#79743268
- Question author: Muralikumar J

### Answer Markdown

Use a pseudo-element to set the gradient as a background, as suggested in 0stone0's duplicate reference. See more: [Temani Afif's answer](https://stackoverflow.com/a/66936639/15167500)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    body {
      height: 100vw;
      background-color: #000;
      
      background: linear-gradient(
        to right bottom,
        #000,
        #a8234b,
        #921db1,
        #422cb2
      );
    }

    .cta-btn {
      position: relative; /* for ::before pseudo element */
      z-index: 1;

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

      /* border: 2px solid transparent; */
      border-radius: 32px; /* Rounded corners */

      background: transparent;
      transition: all 0.3s ease;
    }

    .cta-btn::before {
      content: "";
      position: absolute;
      z-index: -1;
      inset: 0;
      padding: 2px; /* border's width */
      
      border-radius: 32px; /* Rounded corners */
      background: linear-gradient(
        90deg,
        #9DFF71,
        #FFD88D,
        #FF76D5,
        #55BEFF
      );
      
      /* It clears the inner content by content-box and only keeps the padding. Comment it out to see. */
      -webkit-mask: 
        linear-gradient(#fff 0 0) content-box, 
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
              mask-composite: exclude;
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
