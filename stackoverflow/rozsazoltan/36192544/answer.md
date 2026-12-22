# Stack Overflow Question 36192544 — Answers

- Question ID: 36192544
- Question title: Odometer set duration via JavaScript
- Question URL: https://stackoverflow.com/questions/36192544/odometer-set-duration-via-javascript
- Question author: Yudi Chang
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78372254
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/36192544/odometer-set-duration-via-javascript/78372254#78372254
- Question author: Yudi Chang

### Answer Markdown

Set up the mentioned CSS formatting using CSS variables. Subsequently, you can manipulate the CSS variable value using JavaScript.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const el = document.querySelector('.odometer')

    const values = [1234, 9876]
    let index = 1
    const od = new Odometer({
      el: el,
      value: values[0], // default value
     
      // Any option (other than auto and selector) can be passed in here
      format: '( ddd),dd',
      theme: 'default',
    })

    // change duration by input value
    function changeDuration () {
      const duration = document.getElementById('duration').value ?? 3
      // set duration to all .odometer elements
      document.querySelectorAll('.odometer').forEach((e) => {
        e.style.setProperty('--odometer-duration', duration + 's')
      })
    }
     
    // change to new value
    function changeValue () {
      // set duration
      changeDuration()

      // update
      od.update(values[index])
      index = index === 0 ? 1 : 0
    }

<!-- language: lang-css -->

    .odometer {
      margin: 20px 0;
    }

    .odometer {
      --odometer-duration: 3s;
    }

    /* change default duration from default 3s to "duration" */
    /* https://github.com/HubSpot/odometer/issues/91 */
    .odometer.odometer-animating-up .odometer-ribbon-inner, .odometer.odometer-animating-down.odometer-animating .odometer-ribbon-inner {
      -webkit-transition-duration: var(--odometer-duration, 3s) !important;
      -moz-transition-duration: var(--odometer-duration, 3s) !important;
      -ms-transition-duration: var(--odometer-duration, 3s) !important;
      -o-transition-duration: var(--odometer-duration, 3s) !important;
      transition-duration: var(--odometer-duration, 3s) !important;
    }

<!-- language: lang-html -->

    <link rel="stylesheet" href="http://github.hubspot.com/odometer/themes/odometer-theme-default.css" />
    <script src="http://github.hubspot.com/odometer/odometer.js"></script>

    <div>
      <button onclick="changeValue()">Preview</button>
      <label>Duration (s):</label>
      <input type="number" step="0.01" id="duration" value="25.5">
    </div>

    <div class="odometer"></div>

<!-- end snippet -->
