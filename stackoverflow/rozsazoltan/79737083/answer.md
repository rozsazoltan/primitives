# Stack Overflow Question 79737083 — Answers

- Question ID: 79737083
- Question title: justify content in flex layout is not centering text
- Question URL: https://stackoverflow.com/questions/79737083/justify-content-in-flex-layout-is-not-centering-text
- Question author: Mwafak
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79737105
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79737083/justify-content-in-flex-layout-is-not-centering-text/79737105#79737105
- Question author: Mwafak

### Answer Markdown

Within a flex container, the browser tries to stretch the child's width until all the text fits on one line. Once it reaches 140px and realizes the word "go" doesn't fit, it breaks the div, starts a new line, and places "go" on the new line, but it no longer limits the width back to the minimum.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    const slider = document.getElementById('maxWidthSlider');
    const box = document.querySelector('.box');
    const valueDisplay = document.getElementById('maxWidthValue');

    slider.addEventListener('input', () => {
      const val = slider.value;
      box.style.maxWidth = val + 'px';
      valueDisplay.textContent = val;
    });

<!-- language: lang-css -->

    .box {
      background-color: aquamarine;
      width: fit-content;
      max-width: 140px;
      height: 300px;
      display: flex;
      justify-content: center;    /* doesn't center */
      /* text-align: center; */   /* this will center */
    }

    .controls {
      margin-bottom: 20px;
    }

<!-- language: lang-html -->

    <div class="controls">
      <label for="maxWidthSlider">Max width: <span id="maxWidthValue">140</span>px</label>
      <input type="range" id="maxWidthSlider" min="120" max="145" value="140">
    </div>

    <div class="box">
      <div class="text">Hello I'm Here lets go</div>   
    </div>

<!-- end snippet -->

Try out the example - for instance, reduce the maximum width down to 122px, and then you'll see that at 121px even "lets" no longer fits.
