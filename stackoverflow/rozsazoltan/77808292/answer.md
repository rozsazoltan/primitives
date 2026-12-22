# Stack Overflow Question 77808292 — Answers

- Question ID: 77808292
- Question title: how to reset textPlacement.innerHTML
- Question URL: https://stackoverflow.com/questions/77808292/how-to-reset-textplacement-innerhtml
- Question author: Chief_Rice
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77819264
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77808292/how-to-reset-textplacement-innerhtml/77819264#77819264
- Question author: Chief_Rice

### Answer Markdown

Use [span](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/span)s. This way, you can divide your text into two parts. The first span is for the fixed text, and the second span is for the variable color name. You can refer to this separately and modify the text with [`innerText`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/innerText). If possible, avoid using [`innerHTML`](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) unless absolutely necessary.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const button = document.querySelector("button.body-color-change");
    const span = document.querySelector("span.body-color-name");

    button.addEventListener('click', function() {
        const randomColor = (Math.floor(Math.random() * 3)) + 1;
        
        switch(randomColor) {
          case 1:
            document.body.style.background = "#eb1e17";
            span.innerText = "Red";
            break;
          case 2:
            document.body.style.background = "#2390de";
            span.innerText = "Blue";
            break;
          case 3:
            document.body.style.background = "#d9d923";
            span.innerText = "Yellow";
            break;
        }
    });

<!-- language: lang-html -->

    <h1>
      <span>Background Color: </span>
      <span class="body-color-name"></span>
    </h1>

    <button class="body-color-change">Click Me</button>

<!-- end snippet -->
