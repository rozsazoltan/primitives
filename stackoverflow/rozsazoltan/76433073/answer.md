# Stack Overflow Question 76433073 — Answers

- Question ID: 76433073
- Question title: Toggle the position of a button with checkbox
- Question URL: https://stackoverflow.com/questions/76433073/toggle-the-position-of-a-button-with-checkbox
- Question author: Claudio Matheus
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76435636
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76433073/toggle-the-position-of-a-button-with-checkbox/76435636#76435636
- Question author: Claudio Matheus

### Answer Markdown

The approach you've taken is not bad, but there is room for improvement. Please read through the comments added to the code to better understand the underlying principles.

### Solution

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    /* Just sets position of the switch element */
    .switch {
      position: relative;
      display: inline-block;
      width: 60px;
      height: 34px;
    }

    /* Hide input element --> You won't see the checkbox square like this */
    .switch input {
      display: none;
    }

    /* Sets background */
    .slider {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: #555;
      transition: 0.4s;
      cursor: pointer;
      border-radius: 34px;
    }

    /* Sets circle */
    .slider:before {
      position: absolute;  
      width: 26px;
      height: 26px;
      left: 4px;
      bottom: 4px;
      background-color: #fff;
      transition: 0.4s;
      border-radius: 34px;
      
      /* Sets icon when value of checkbox is false */
      font-family: "Font Awesome 5 Free";
      content: "\f186"; /* Font Awesome fas-moon */
      font-weight: 900;
      font-size: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Sets background when value of checkbox is TRUE */
    .switch input:checked + .slider {
      background-color: #ccc;
    }

    /* Sets icon when value of checkbox is TRUE */
    .switch input:checked + .slider:before {
      content: "\f185"; /* Font Awesome fas-sun */
      transform: translateX(26px);
    }

<!-- language: lang-html -->

    <!-- Import FontAwesome -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">

    <!-- Switch input -->
    <label class="switch" for="checkbox">
      <!-- Store true/false value -->
      <input type="checkbox" id="checkbox" />
      <!-- Show circle with moon/sun icon -->
      <div class="slider round" />
    </label>


<!-- end snippet -->

### More information

- [`::before` psuedoelement](https://developer.mozilla.org/en-US/docs/Web/CSS/::before) - MDN
- [CSS `content` property](https://developer.mozilla.org/en-US/docs/Web/CSS/content) - MDN
- https://stackoverflow.com/questions/4146933/insert-special-character-using-before-pseudo-class-in-css - Stack Overflow answer
- [CSS Pseudo-elements](https://fontawesome.com/v5/docs/web/advanced/css-pseudo-elements) - FontAwesome docs
