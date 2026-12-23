# Stack Overflow Question 79707551

- Question ID: 79707551
- Title: Set div height to half the width minus 50px
- URL: https://stackoverflow.com/questions/79707551/set-div-height-to-half-the-width-minus-50px
- Question author: Alo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

To make my div’s height equal to its width, I use aspect-ratio. For example:

    width: calc((100% / 5) - 8px);
    aspect-ratio: 1;

Now, I want the height to be half the width minus 50px. I can’t just use calc() inside aspect-ratio. Is there an efficient way to achieve this without using JavaScript or viewport units (like vw)?

Thank you!
