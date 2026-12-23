# Stack Overflow Question 76541191 — Answers

- Question ID: 76541191
- Question title: white-space: nowrap with flex: 1; child width too small to fit text
- Question URL: https://stackoverflow.com/questions/76541191/white-space-nowrap-with-flex-1-child-width-too-small-to-fit-text
- Question author: bonzo7aab
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76541474
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76541191/white-space-nowrap-with-flex-1-child-width-too-small-to-fit-text/76541474#76541474
- Question author: bonzo7aab

### Answer Markdown

### Solution # 1 (with flex) 

- the width of the elements is equal to the width of the **shortest element**

Use `flex-basis`.

> The `flex-basis` property determines the initial size of a flex item before the remaining space is distributed by the system during layout.

[More information](https://stackoverflow.com/a/76521790/15167500) - Stack Overflow Answer

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .flex {
      display: flex;
      width: fit-content;
    }

    .button {
      flex-basis: 100%; /* HERE (in child element) */
      padding: 10px 20px; 
      white-space: nowrap;
      min-width: 130px;
      width: 100%;
      overflow: auto;
    }

    .button1 {
      background: red;
    }

    .button2 {
      background: green;
    }

<!-- language: lang-html -->

    <h2>Solution (with 2 elements)</h2>
    <div class="flex">
      <div class="button button1">Short Text</div>
      <div class="button button2">A Long Text Button That Has Greater Width </div>
    </div>

    <h2>Solution (with more elements)</h2>
    <div class="flex">
      <div class="button button1"># 1 Short Text</div>
      <div class="button button2"># 2 A Long Text Button That Has Greater Width </div>
      <div class="button button1"># 3 Short Text</div>
      <div class="button button2"># 4 A Long Text Button That Has Greater Width </div>
      <div class="button button1"># 5 Short Text</div>
      <div class="button button1"># 6 Short Text</div>
      <div class="button button1"># 7 Short Text</div>
    </div>

<!-- end snippet -->


### Solution # 2 (with flex and javascript)

- the width of the elements is equal to the width of the **longest element**

Use JavaScript to set children's width to width of longest element.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // Get all container
    const flexContainers = document.querySelectorAll('.flex')

    // Run function to all container
    flexContainers.forEach((flexContainer) => {
      // Get all children from current container
      const children = flexContainer.querySelectorAll('.button')
      // Find longest child
      let longestChild = children[0]
      children.forEach((child) => {
        if (child.scrollWidth > longestChild.scrollWidth) {
          longestChild = child
        }
      })
      // Set width of children
      children.forEach((child) => {
        child.style.width = `${longestChild.scrollWidth}px`
      })
    })

<!-- language: lang-css -->

    .flex {
      display: flex;
      width: fit-content;
    }

    .button {
      flex-basis: 100%; /* HERE (in child element) */
      padding: 10px 20px; 
      white-space: nowrap;
      min-width: 130px;
      width: 100%;
    }

    .button1 {
      background: red;
    }

    .button2 {
      background: green;
    }

<!-- language: lang-html -->

    <h2>Solution (with 2 elements)</h2>
    <div class="flex">
      <div class="button button1">Short Text</div>
      <div class="button button2">A Long Text Button That Has Greater Width </div>
    </div>

    <h2>Solution (with more elements)</h2>
    <div class="flex">
      <div class="button button1"># 1 Short Text</div>
      <div class="button button2"># 2 A Long Text Button That Has Greater Width </div>
      <div class="button button1"># 3 Short Text</div>
      <div class="button button2"># 4 A Long Text Button That Has Greater Width </div>
      <div class="button button1"># 5 Short Text</div>
      <div class="button button1"># 6 Short Text</div>
      <div class="button button1"># 7 Short Text</div>
    </div>

<!-- end snippet -->
