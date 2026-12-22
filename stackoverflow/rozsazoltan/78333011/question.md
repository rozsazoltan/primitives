# Stack Overflow Question 78333011

- Question ID: 78333011
- Title: Issues with jsPDF
- URL: https://stackoverflow.com/questions/78333011/issues-with-jspdf
- Question author: user24384837
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

So I recently started learning HTML/JavaScript. I am trying to create a page where the information entered can then be stored in a PDF for saving/printing. I have had a lot of issues trying to get this to work, so I went in search of some basic code just so I could see that jsPDF works before continuing with my project. This is the code that I found:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Create a function to generate the PDF
    function generatePDF() {
      const doc = new jsPDF();
      doc.text('Hello, World!', 10, 10);
      doc.save('my-document.pdf');
    }

    // Attach the function to the button click event
    document.getElementById('cmd').addEventListener('click', generatePDF);

<!-- language: lang-html -->

    <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.3/jspdf.umd.min.js"></script>

    <div id="abc">
      <!-- Your content here -->
      <p>Hello, World!</p>
    </div>
    <button id="cmd">Generate PDF</button>

<!-- end snippet -->

The issue I have is that this is also giving an error when inspected through edges dev tools. This is the error I'm catching:

> Uncaught ReferenceError: jsPDF is not defined at HTMLButtonElement.generatePDF

Being so new to this I really have no idea why it is giving me this error.

I have tried multiple different library references for jsPDF all to that same result.
