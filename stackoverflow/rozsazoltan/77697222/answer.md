# Stack Overflow Question 77697222 — Answers

- Question ID: 77697222
- Question title: Copy Text to Clipboard loop result
- Question URL: https://stackoverflow.com/questions/77697222/copy-text-to-clipboard-loop-result
- Question author: jhunlio
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 77697255
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/77697222/copy-text-to-clipboard-loop-result/77697255#77697255
- Question author: jhunlio

### Answer Markdown

The identifier is called an identifier because it identifies one element. If you use it for three elements, only the first ID will take effect, and the browser will ignore the others.

For three input fields, use three different IDs.


### Example

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function myFunction(id) {
      // Get the text field
      var copyText = document.getElementById(id);

      // Select the text field
      copyText.select();
      copyText.setSelectionRange(0, 99999); // For mobile devices

      // Copy the text inside the text field
      navigator.clipboard.writeText(copyText.value);

      // Alert the copied text
      alert("Copied the text: " + copyText.value);
    }

<!-- language: lang-html -->

    <input type="text" value="Hello World 1st input" id="myInput-1">
    <button onclick="myFunction('myInput-1')">Copy text</button>

    <input type="text" value="Hello World 2nd input" id="myInput-2">
    <button onclick="myFunction('myInput-2')">Copy text</button>

    <input type="text" value="Hello World 3rd input" id="myInput-3">
    <button onclick="myFunction('myInput-3')">Copy text</button>

<!-- end snippet -->


### More information

- [`id` attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id) - MDN Docs
- [Why are duplicate ID values not allowed in HTML?](https://stackoverflow.com/questions/48240240/why-are-duplicate-id-values-not-allowed-in-html) - StackOverflow Answer
