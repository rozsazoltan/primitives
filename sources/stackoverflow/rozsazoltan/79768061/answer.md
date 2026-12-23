# Stack Overflow Question 79768061 — Answers

- Question ID: 79768061
- Question title: Justify inner flex-box in center of parent div
- Question URL: https://stackoverflow.com/questions/79768061/justify-inner-flex-box-in-center-of-parent-div
- Question author: Chris Crawshaw
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79768066
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79768061/justify-inner-flex-box-in-center-of-parent-div/79768066#79768066
- Question author: Chris Crawshaw

### Answer Markdown

You only need one flexbox. With `mx-auto` you can center it.

A flexbox is a flexible container, so using `max-w-fit` won't help much, because it tries to grow as large as possible. Once it reaches its maximum width, `flex-wrap` will break the line and start a new row, but it won't shrink any further.

Since `flex` tries to stretch to the maximum available space, with `max-w-fit` this will end up being the full screen if there are no other constraints. In that case, even if you center it in any way, it won't be visually noticeable.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div id='outer'>
      <div id='inner' class='mx-auto max-w-xl flex flex-row flex-wrap justify-start shrink gap-6 border-2 border-black'>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 1</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 2</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 3</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 4</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 5</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 6</span></div>
        <div class='w-64 h-80 border-2 rounded border-black'><span>Div 7</span></div>
      </div>
    </div>

<!-- end snippet -->

So if you manage to set the maximum width with a fixed value, the flexbox won't stretch beyond that fixed value, and you'll be able to center it - otherwise, you won't.


And ultimately, if you understood this, [Wongjn posted an answer in which he calculates the flex width](https://stackoverflow.com/a/79768072/15167500). For this, the widths of the child elements need to be either the same or statically known. He used dynamically identical children, which allowed him to calculate the parent flex width.
