# Stack Overflow Question 77697222

- Question ID: 77697222
- Title: Copy Text to Clipboard loop result
- URL: https://stackoverflow.com/questions/77697222/copy-text-to-clipboard-loop-result
- Question author: jhunlio
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

The HTML code below is a loop result. All I want is to copy the input value by clicking the button, but I can't make it work.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function myFunction() {
      // Get the text field
      var copyText = document.getElementById("myInput");

      // Select the text field
      copyText.select();
      copyText.setSelectionRange(0, 99999); // For mobile devices

      // Copy the text inside the text field
      navigator.clipboard.writeText(copyText.value);

      // Alert the copied text
      alert("Copied the text: " + copyText.value);
    }

<!-- language: lang-html -->

    <input type="text" value="Hello World" id="myInput">
    <button onclick="myFunction()">Copy text</button>

    <input type="text" value="Hello World fdasfds" id="myInput">
    <button onclick="myFunction()">Copy text</button>

    <input type="text" value="Hello World fdasfd fsdafds" id="myInput">
    <button onclick="myFunction()">Copy text</button>

<!-- end snippet -->

If there is only one entry, it works perfectly.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function myFunction() {
      // Get the text field
      var copyText = document.getElementById("myInput");

      // Select the text field
      copyText.select();
      copyText.setSelectionRange(0, 99999); // For mobile devices

      // Copy the text inside the text field
      navigator.clipboard.writeText(copyText.value);

      // Alert the copied text
      alert("Copied the text: " + copyText.value);
    }

<!-- language: lang-html -->

    <input type="text" value="Hello World fdasfd fsdafds" id="myInput">
    <button onclick="myFunction()">Copy text</button>

<!-- end snippet -->
