# Stack Overflow Question 76108750 — Answers

- Question ID: 76108750
- Question title: hide first content of class with css
- Question URL: https://stackoverflow.com/questions/76108750/hide-first-content-of-class-with-css
- Question author: JJMontalban
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76108817
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76108750/hide-first-content-of-class-with-css/76108817#76108817
- Question author: JJMontalban

### Answer Markdown

### How to can hide only text without child elements?

If it is truly impossible to separate the "**FIRST TEXT**" text into a distinct element, then the text itself should be hidden rather than the element.

In this case, you can play with settings such as `font-size`, `color`, `line-height`, and `visibility` all of which **can assist in displaying the text**. Of course, the **child element's settings must still override those of the parent element**.

### Example
<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .class_1 {
      color: transparent;
      line-height: 0;
    }

    .class_2 {
      color: black;
      line-height: auto;
    }

<!-- language: lang-html -->

    <div class="class_1">
      FIRST TEXT               
      <div class="class_2">
        SECOND CONTENT
      </div>
    </div>  

<!-- end snippet -->

In my example, I **removed the font color from class_1**, which meant that I had to reset the font color for class_2 to black. This left an empty space where "FIRST CONTENT" used to be. To **remove the empty space, I had to set the line-height to 0**, but then I needed to set the line-height to "auto" (or another appropriate value) in the child element. If it's important that the element cannot be selected in any way, then you should set the visibility property to "hidden" in the parent element and "visible" in every child element.
