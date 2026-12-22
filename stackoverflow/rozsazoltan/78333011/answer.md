# Stack Overflow Question 78333011 — Answers

- Question ID: 78333011
- Question title: Issues with jsPDF
- Question URL: https://stackoverflow.com/questions/78333011/issues-with-jspdf
- Question author: user24384837
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78333083
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78333011/issues-with-jspdf/78333083#78333083
- Question author: user24384837

### Answer Markdown

### Solution

The latest released version of `jspdf` is not `2.5.3` but `2.5.1`. Accordingly, I have inserted a new CDN. See here: https://www.npmjs.com/package/jspdf

`jspdf` does not expose a class to you directly, instead, it places a property named `jspdf` into the `window` object as a global variable, from which we can instantiate the class. I have done this. Your code should now be functional.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Create a function to generate the PDF
    function generatePDF() {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      doc.text('Hello, World!', 10, 10);
      doc.save('my-document.pdf');
    }

    // Attach the function to the button click event
    document.getElementById('cmd').addEventListener('click', generatePDF);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" integrity="sha512-qZvrmS2ekKPF2mSznTQsxqPgnpkI4DNTlrdUmTzrDgektczlKNRRhy5X5AAOnx5S09ydFYWWNSfcEqDTTHgtNA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="abc">
      <p>Hello, World!</p>
    </div>
    <button id="cmd">Generate PDF</button>

<!-- end snippet -->

### Is the `window.` object invocation optional?

As @slebetman's comment also points out, since JavaScript searches for the invoked variable at every level, if your `jspdf` variable is not declared, then the `window.jspdf` parameter is invoked instead. You can read more about this behavior here: [What's the difference between a global variable and a 'window.variable' in JavaScript?](https://stackoverflow.com/a/6349260/15167500) - Stack Overflow answer

I would like to highlight an important detail from the linked description, with which I can identify, questioning whether we are simplifying the code or not:
> Since I have to double check whether it's a typo or not, I personally find it more readable to set `window.foo` directly.
> ([Source](https://stackoverflow.com/a/6349260/15167500))

Consequently, you can simplify your code by omitting the `window.` invocation, but it's important to note that the creator of the `jspdf` package declared the variable's value there.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-js -->

    // Create a function to generate the PDF
    function generatePDF() {
      const doc = new jspdf.jsPDF();
      doc.text('Hello, World!', 10, 10);
      doc.save('my-document.pdf');
    }

    // Attach the function to the button click event
    document.getElementById('cmd').addEventListener('click', generatePDF);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" integrity="sha512-qZvrmS2ekKPF2mSznTQsxqPgnpkI4DNTlrdUmTzrDgektczlKNRRhy5X5AAOnx5S09ydFYWWNSfcEqDTTHgtNA==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>

    <div id="abc">
      <p>Hello, World!</p>
    </div>
    <button id="cmd">Generate PDF</button>

<!-- end snippet -->
