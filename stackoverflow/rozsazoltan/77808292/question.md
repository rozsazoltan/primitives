# Stack Overflow Question 77808292

- Question ID: 77808292
- Title: how to reset textPlacement.innerHTML
- URL: https://stackoverflow.com/questions/77808292/how-to-reset-textplacement-innerhtml
- Question author: Chief_Rice
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want it so that when the button is pressed, it resets the value of `textPlacement.innerHTML` to an empty string, ensuring there is no text. The issue is that currently, when I press the button, it adds the new value to the right of the previous values. Please keep in mind that I want to retain the HTML text "Background Color: ".

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    let textPlacement = document.getElementById("insert-colour");
    let simpBackgroundColour = (Math.floor(Math.random() * 3)) + 1;

    textPlacement.innerHTML += "";

    if (simpBackgroundColour === 1) {
      document.body.style.background = "#eb1e17";
      textPlacement.innerHTML += "Red";
    } else if (simpBackgroundColour === 2) {
      document.body.style.background = "#2390de";
      textPlacement.innerHTML += "Blue";
    } else {
      document.body.style.background = "#d9d923";
      textPlacement.innerHTML += "Yellow";
    }

<!-- language: lang-html -->

    <h class="background-colour-box" id="insert-colour">Background Colour : </h>

    <div class="button">Click Me</div>

<!-- end snippet -->
