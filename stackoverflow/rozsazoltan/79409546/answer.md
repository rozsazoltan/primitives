# Stack Overflow Question 79409546 — Answers

- Question ID: 79409546
- Question title: How to show the date picker if I click the parent div after explictly hiding the date type input in React?
- Question URL: https://stackoverflow.com/questions/79409546/how-to-show-the-date-picker-if-i-click-the-parent-div-after-explictly-hiding-the
- Question author: Gukkey
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79409625
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79409546/how-to-show-the-date-picker-if-i-click-the-parent-div-after-explictly-hiding-the/79409625#79409625
- Question author: Gukkey

### Answer Markdown

You can open the picker menu of individual input fields with the showPicker() method using an external event.

* [HTMLInputElement: `showPicker()` method](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/showPicker) - MDN Docs

> Note: Pickers for `date`, `datetime-local`, `month`, `time`, `week` are launched in the same way. They cannot be shown here because live examples run in a cross-origin frame, and would cause a [`SecurityError`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/showPicker#securityerror)

This does not work in an iframe or in the StackOverflow CodeSnippet! Create your own reproduction based on the code. I have attached the result in the image.

If you hide the date input field (`display: none;`), it won't be able to calculate its current position. Instead, make the parent div `relative`. Position the input in the bottom left corner, and set its `height` and `width` to `0`.

[![result of code snippet][1]][1]

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.25.6/babel.min.js"></script>
<script src="https://unpkg.com/@tailwindcss/browser@4"></script>

<div id="root"></div>

<script type="text/babel" data-presets="env,react">
const { useState, useRef } = React;

function DatePickerComponent() {
  const [date, setDate] = useState("");
  const inputRef = useRef(null);

  const handleDateOverlay = () => {
    inputRef.current?.showPicker();
  };

  const handleDateChange = (e) => {
    setDate(e.target.value);
  };

  return (
    <div className="space-x-4 p-4">
      <div
        class="relative cursor-pointer"
        onClick={handleDateOverlay}
      >
        <span className="text-3xl">📅</span>
        <span className="text-lg">{date}</span>
        <input
          ref={inputRef}
          type="date"
          value={date}
          onChange={handleDateChange}
          className="w-0 h-0 absolute bottom-0 left-0 -z-10"
        />
      </div>
    </div>
  );
}

ReactDOM.render(<DatePickerComponent />, document.getElementById('root'));
</script>
```

  [1]: https://i.sstatic.net/M6EcVcnp.png
