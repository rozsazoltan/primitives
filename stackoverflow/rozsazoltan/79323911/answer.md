# Stack Overflow Question 79323911 — Answers

- Question ID: 79323911
- Question title: How to Identify a image is portrait or landscape image in react js?
- Question URL: https://stackoverflow.com/questions/79323911/how-to-identify-a-image-is-portrait-or-landscape-image-in-react-js
- Question author: user14901540
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79323935
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79323911/how-to-identify-a-image-is-portrait-or-landscape-image-in-react-js/79323935#79323935
- Question author: user14901540

### Answer Markdown

### Widths and heights

Use JavaScript to query the width and height of an image, then compare the two values. If they are equal, it is a square; if the width is greater, it is landscape; if the height is greater, it is portrait.

### Detecting the original image manipulation

An image can be rotated from its original orientation. This information can be read from the image's EXIF metadata. For example, by using the [`exif-js`](https://www.npmjs.com/package/exif-js) library, you can extract the image's metadata and determine from the "orientation" value whether the image is currently in a portrait or landscape orientation.

Orientation values:
- 1: No rotation.
- 6: Rotated 90 degrees clockwise (a landscape image becomes portrait).
- 8: Rotated 90 degrees counterclockwise (a landscape image becomes portrait, or a portrait image becomes landscape).
- etc.; Source: [Rotate photos to be upright (sirv.com)](https://sirv.com/help/articles/rotate-photos-to-be-upright/)

[![enter image description here][1]][1]

For example, if an image's width is greater than its height, we see it as a landscape image. However, if it is rotated 90 degrees clockwise or counterclockwise, it might originally have been a portrait image.


  [1]: https://i.sstatic.net/wiaHHgnY.png
