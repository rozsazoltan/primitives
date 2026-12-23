# Stack Overflow Question 76480175

- Question ID: 76480175
- Title: Hide corner slashes of resize property but functionality should work
- URL: https://stackoverflow.com/questions/76480175/hide-corner-slashes-of-resize-property-but-functionality-should-work
- Question author: sathish kumar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have implemented the resize functionality using the following code. I need to get rid of that corner slashes while using the resize property but the functionality should work. can we achieve it?

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    div {
      border: 2px solid;
      padding: 20px; 
      width: 300px;
      resize: horizontal;
      overflow: auto;
    }

<!-- language: lang-html -->

    <div>
      <p>Let the user resize both the height and the width of this div element.</p>
      <p>To resize: Click and drag the bottom right corner of this div element.</p>
    </div>

<!-- end snippet -->

[![resize corner slashes][1]][1]

  [1]: https://i.sstatic.net/hnIhQ.png
