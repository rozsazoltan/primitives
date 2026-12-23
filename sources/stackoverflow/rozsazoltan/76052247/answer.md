# Stack Overflow Question 76052247 — Answers

- Question ID: 76052247
- Question title: CSS code to modify reading from english digits to danish digits
- Question URL: https://stackoverflow.com/questions/76052247/css-code-to-modify-reading-from-english-digits-to-danish-digits
- Question author: Jacob
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76052411
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76052247/css-code-to-modify-reading-from-english-digits-to-danish-digits/76052411#76052411
- Question author: Jacob

### Answer Markdown

### How to can solve with **CSS**?

**CSS is not suitable** for replacing characters in the text, as CSS deals with the appearance and style, not the content of the text. Character replacement is usually done with JavaScript.

### Solution

With **JavaScript can** use:

```js
cell.textContent.replace('.', ',')
```

If I understand correctly, then `cell.textContent` is of type string. So, you can replace `.` to `,` in text.

If it's not already of string type, you can convert it to one: `toString()`

Or you can use `NumberFormat`:
```js
const formatter = new Intl.NumberFormat('da-DK', { style: 'decimal' });
const formattedNumber = formatter.format(cell.textContent);
```

### Example
```js
// if cell.textContent is string
tableCellsArray = tableCellsArray.map(function (cell) {

  // Replace . to ,
  cell.textContent = cell.textContent.replace('.', ',');

  return cell;
});


// if cell.textContent is number
const formatter = new Intl.NumberFormat('da-DK', { style: 'decimal' });
tableCellsArray = tableCellsArray.map(function (cell) {

  // It's worth saving the formatted value in a separate key
  // so that the original number format is preserved,
  // and the Danish format can be displayed on the screen.
  cell.danishTextContent = formatter.format(cell.textContent);

  return cell;
});

```
