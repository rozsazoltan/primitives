# Stack Overflow Question 78346398 — Answers

- Question ID: 78346398
- Question title: Why don't image load requests show up in network requests for me?
- Question URL: https://stackoverflow.com/questions/78346398/why-dont-image-load-requests-show-up-in-network-requests-for-me
- Question author: Evgeniy
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78346463
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78346398/why-dont-image-load-requests-show-up-in-network-requests-for-me/78346463#78346463
- Question author: Evgeniy

### Answer Markdown

The cached images won't be re-downloaded, so they won't appear in the network tab. So these images do not affect the loading, but their status appears as: "200 OK (from disk cache)".

You need to check `:before` and `:after` pseudo-elements separately because they are not standalone HTML elements, but rather parts of an element.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    var elems = document.querySelectorAll('*'),
      backgrounds = [];

    elems.forEach(function(elem) {
      var computedStyle = window.getComputedStyle(elem),
          backgroundImage = computedStyle.getPropertyValue('background-image');

      // If the background image of the element is not 'none', add it to the backgrounds array
      if (backgroundImage !== 'none') {
        backgrounds.push(backgroundImage);
      }

      // Check if there is a ::before pseudo-element and its background image
      var beforeBackgroundImage = window.getComputedStyle(elem, ':before').getPropertyValue('background-image');
      if (beforeBackgroundImage && beforeBackgroundImage !== 'none') {
        backgrounds.push(beforeBackgroundImage);
      }

      // Check if there is an ::after pseudo-element and its background image
      var afterBackgroundImage = window.getComputedStyle(elem, ':after').getPropertyValue('background-image');
      if (afterBackgroundImage && afterBackgroundImage !== 'none') {
        backgrounds.push(afterBackgroundImage);
      }
    });

    console.log(backgrounds);

<!-- language: lang-css -->

    .example-div:before {
      content: '';
      position: absolute;
      width: 200px;
      height: 200px;
      border: 1px solid #000;
      background-image: url('https://picsum.photos/200/200');
    }

<!-- language: lang-html -->

    <div class="example-div"></div>

<!-- end snippet -->
