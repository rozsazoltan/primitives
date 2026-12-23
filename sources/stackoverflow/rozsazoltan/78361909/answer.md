# Stack Overflow Question 78361909 — Answers

- Question ID: 78361909
- Question title: Responsiveness with tailwind and resolution
- Question URL: https://stackoverflow.com/questions/78361909/responsiveness-with-tailwind-and-resolution
- Question author: taha maatof
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78361973
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78361909/responsiveness-with-tailwind-and-resolution/78361973#78361973
- Question author: taha maatof

### Answer Markdown

In the browser, using the zoom function manipulates the width and height of the window.

If you set the browser to _150% zoom_ on a _1920 px_ wide monitor, you've effectively reduced the original width to _2/3 of its size_.

```
1920px / 3 * 2 = 1280px
```

And _1280 px_ corresponds to the formatting of `lg:text-yellow-400`. Tailwind perfectly tracks the zoom.

Extra: The width is minimally influenced by the presence of the scrollbar. This typically subtracts about 10-12 px from it.

### Calculator

I quickly wrote you a calculator where you input the monitor width, specify the zoom percentage, and it calculates the new effective width for you.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function calculateNewWidth() {
      const originalWidth = document.getElementById("originalWidth").value;
      const zoomPercentage = document.getElementById("zoomPercentage").value;

      // Calculate new width
      const newWidth = originalWidth / (zoomPercentage / 100);

      document.getElementById("result").textContent = `New Width: ${newWidth}px`;
    }

<!-- language: lang-html -->

    <div>
      <label for="originalWidth">Original Width (px):</label>
      <input type="number" id="originalWidth" min="0" required value="1920"> px
    </div>

    <div>
      <label for="zoomPercentage">Zoom Percentage:</label>
      <input type="number" id="zoomPercentage" min="0" required value="150"> %
    </div>

    <button onclick="calculateNewWidth()">Calculate</button>

    <p id="result"></p>

<!-- end snippet -->

So you're asking the browser to make the content larger. It achieves this by pretending that the webpage is being viewed on a smaller monitor instead of the width of your actual monitor, and then stretches the content obtained in this way to fit your screen. But the website will think that you're actually using a smaller screen.
