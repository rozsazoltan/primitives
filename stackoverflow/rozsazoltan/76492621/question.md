# Stack Overflow Question 76492621

- Question ID: 76492621
- Title: select value change via javascript
- URL: https://stackoverflow.com/questions/76492621/select-value-change-via-javascript
- Question author: Akshay J
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown



<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    function sync_animations(abc) {
      abc.dataset.chosen = abc.value;
      for (let a of document.getAnimations()) {
        a.startTime = 0;
      }
    }

<!-- language: lang-css -->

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

<!-- end snippet -->


I can see the border around the select when I change the value of select via the UI. 

[![enter image description here][1]][1]

But when I set the value via javascript, it does not show the animation.
[![enter image description here][2]][2]


  [1]: https://i.sstatic.net/4OldD.png
  [2]: https://i.sstatic.net/0pVBQ.png
