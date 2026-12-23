# Stack Overflow Question 76492621 — Answers

- Question ID: 76492621
- Question title: select value change via javascript
- Question URL: https://stackoverflow.com/questions/76492621/select-value-change-via-javascript
- Question author: Akshay J
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76492686
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76492621/select-value-change-via-javascript/76492686#76492686
- Question author: Akshay J

### Answer Markdown

**The `change event` only triggers when there are user-initiated changes.** Modifications made through JavaScript in the background, which we **call manipulation, do not trigger the `change event`**.

When manipulating the value attribute of your `<select>` element using JavaScript, you should call your `sync_animations()` function and pass the select element to it. See the example below.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function sync_animations(abc) {
      abc.dataset.chosen = abc.value;
      for (let a of document.getAnimations()) {
        a.startTime = 0;
      }
    }

    function manipulate(value) {
      const selectElement = document.getElementById("select_nonsdwan_37");
      selectElement.value = value;
      sync_animations(selectElement);
    }

<!-- language: lang-css -->

    select, button {
      display: block;
      margin-bottom: 16px;
    }

    button {
      margin: 4px;
    }

    select[data-chosen] {
      outline-offset: 2px;
      outline: 12px solid;
    }

    select[data-chosen='green'] {
      outline-color: green;
    }

    select[data-chosen='red'] {
      outline-color: red;
    }

    select[data-chosen='grey'] {
      outline-color: grey;
    }

    select[data-chosen='blinkgreen'] {
      outline-color: green;
      animation: blink 2s;
      animation-iteration-count: infinite;
    }

    select[data-chosen='blinkred'] {
      outline-color: red;
      animation: blink 2s;
      animation-iteration-count: infinite;
    }

    @keyframes blink {
      100% {
        outline-offset: 2px;
        outline: 12px solid;
        outline-color: transparent;
      }
    }

<!-- language: lang-html -->

    <select onchange="sync_animations(this)" id="select_nonsdwan_37">
      <option value="blinkgreen">Running (Fine)</option>
      <option value="blinkred">Running (Issues)</option>
      <option value="green">Completed (Fine)</option>
      <option value="red">Completed (Issues)</option>
      <option value="grey" selected="selected">Yet to start</option>
    </select>

    <button onclick="manipulate('blinkgreen')">Manipulate - blinkgreen</button>
    <button onclick="manipulate('blinkred')">Manipulate - blinkred</button>
    <button onclick="manipulate('green')">Manipulate - green</button>
    <button onclick="manipulate('grey')">Manipulate - grey</button>

<!-- end snippet -->
