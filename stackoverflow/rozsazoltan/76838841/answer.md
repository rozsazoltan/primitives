# Stack Overflow Question 76838841 — Answers

- Question ID: 76838841
- Question title: How do you center a label inside a div at the middle of a webpage?
- Question URL: https://stackoverflow.com/questions/76838841/how-do-you-center-a-label-inside-a-div-at-the-middle-of-a-webpage
- Question author: Emad Shalabi
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76838872
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76838841/how-do-you-center-a-label-inside-a-div-at-the-middle-of-a-webpage/76838872#76838872
- Question author: Emad Shalabi

### Answer Markdown

### Solution

Need to add `display: block;` to `<label>`:

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    #counter_label {
      display: block;
      text-align: center;
      margin: 0 auto;
      height: 200px;
      width: 300px;
      font-family: "Comic Sans MS";
      background-color: aqua;
      padding-left: 15%;
      padding-right: 15%;
    }


    #counter_body{
      color: red;
      border: 1px solid rgb(255, 0, 136);
      border-radius: 5%;
      padding-top: 20%;
      padding-left: 15%;
      padding-right: 15%;
      background: rgb(183, 154, 159);
      height: 200px;
      width: 300px;
      margin: auto;
    }

<!-- language: lang-html -->

    <label id = "counter_label">0</label>

    <div id="counter_body">
      <button type="button" id="increase">Increase</button>
      <button type="button" id="decrease">Decrease</button>
      <button type="button" id="reset">Reset</button>
      <button type="submit" id="submit">Submit</button>
    </div>

    <p id="counter_output"></p>

<!-- end snippet -->

### More information

- [List of HTML tags](https://developer.mozilla.org/en-US/docs/Web/HTML/Element) - MDN Docs
- [`<label>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label) - MDN Docs

**In any case, I consider this incorrect: if the function of the `<label>` differs from the names of the `<input>` fields, it is better to use an appropriate tag instead.** In most cases, we use `<div>`, but if you want to provide a heading, then the `<h1>`, etc. tags can also be helpful.
