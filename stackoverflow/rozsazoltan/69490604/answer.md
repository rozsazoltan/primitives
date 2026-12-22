# Stack Overflow Question 69490604 — Answers

- Question ID: 69490604
- Question title: Prevents dragging <input type="range"> slider with mouse when selected as text in Chrome
- Question URL: https://stackoverflow.com/questions/69490604/prevents-dragging-input-type-range-slider-with-mouse-when-selected-as-text-i
- Question author: WillD
- Answer count: 2
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 2

- Answer ID: 79764554
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/69490604/prevents-dragging-input-type-range-slider-with-mouse-when-selected-as-text-i/79764554#79764554
- Question author: WillD

### Answer Markdown

It seems that Chrome handles the `<input>` DOM element differently from other elements. Regardless of the type, the issue can be reproduced, but it's especially noticeable with range inputs, since a `drag` event there is expected to trigger an action.

<!-- begin snippet: js hide: true console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    p, input {
      display: block;
      margin-block: 1em;
      user-select: none;
    }

<!-- language: lang-html -->

    <div>
      Click here, then press Ctrl+A
      <input type="text" value="test">
      <p>Hello World</p>
    </div>

<!-- end snippet -->

|Chrome result after <kbd>CTRL</kbd><kbd>A</kbd>|Firefox result after <kbd>CTRL</kbd><kbd>A</kbd>|
|---|---|
|[![Chrome result after CTRL+A selection][1]][1]|[![Firefox result after CTRL+A selection][2]][2]|

Chrome also highlights the contents of the `<input>`. In the case of a range this isn't visible, but it definitely happens in the background, which proves that the `<input>` element does not respect `user-select: none;` in any way. This is unexpected behavior - a bug.

Although the [@root's solution](https://stackoverflow.com/a/79764536/15167500) is nice, as it wraps the `input[type=range]` element in a separate element and disables selection on it, it doesn't prevent direct text selection on `<input>` element. The approach is somewhat problematic because it would require wrapping every `input[type=range]` in a separate element, and it fails if this wrapping is omitted or not feasible.

Instead of wrapping in a separate parent span, you can simply apply `user-select: none;` directly to the input element and all its pseudo-elements, like this:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    input[type="range"] {
      user-select: none;
    }

<!-- language: lang-html -->

    <div>
      Triple click here, then drag (!) the slider
      <input type="range">
    </div>

<!-- end snippet -->

**Note**: _This provides a solution for mouse selection, but not for the <kbd>CTRL</kbd><kbd>A</kbd> combination. However, it doesn't require extra JS code or wrapping in an additional parent element._

**Note**: _In [my original example](https://stackoverflow.com/revisions/79764554/1), I favored extending `user-select: none;` to pseudo-elements (`-webkit-slider-thumb` and `-webkit-slider-runnable-track`), but later I realized that this was merely a side effect of incorrect testing; in fact, when triple-clicking to select the sibling text, the `<input>` is already protected by the `user-select: none;` mentioned in the question._

Another interesting point is that although [@root's solution](https://stackoverflow.com/a/79764536/15167500) of wrapping the `<input>` in an element solves the `input[type=range]` problem, for other inputs it remains obvious that the content of an `<input>` cannot be prevented from being selected using `user-select: none;`.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    :has(> input[type="text"]) {
      user-select: none;
    }

<!-- language: lang-html -->

    <div>
      Click here, then press Ctrl+A
      <span>
        <input type="text" value="test">
      </span>
    </div>

<!-- end snippet -->

I think if the content selection issue could be resolved, it would also fix the inconsistent behavior of range inputs. I believe this is something that should rather be reported as a bug in Chromium.


  [1]: https://i.sstatic.net/y1lUwn0w.png
  [2]: https://i.sstatic.net/8f6D42TK.png

## Answer 2 of 2

- Answer ID: 79764552
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/69490604/prevents-dragging-input-type-range-slider-with-mouse-when-selected-as-text-i/79764552#79764552
- Question author: WillD

### Answer Markdown

From [@pmad's answer](https://stackoverflow.com/a/75632932/15167500), it's not clear why `e.stopImmediatePropagation()` and resetting `draggable` are necessary. Simply calling `e.preventDefault()` as described in the question works, but it doesn't need to be applied to the entire `drag` event. You only need to ignore text selection once at the start of the drag, during the `dragstart` event:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('input[type="range"]').addEventListener('dragstart', (e) => {
      e.preventDefault();
    });

<!-- language: lang-html -->

    <input type="range">

<!-- end snippet -->
