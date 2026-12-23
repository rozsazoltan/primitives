# Stack Overflow Question 79579372 — Answers

- Question ID: 79579372
- Question title: How to add a repeating header after injecting a page break at a specific table row?
- Question URL: https://stackoverflow.com/questions/79579372/how-to-add-a-repeating-header-after-injecting-a-page-break-at-a-specific-table-r
- Question author: Dóra Botos
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79579473
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79579372/how-to-add-a-repeating-header-after-injecting-a-page-break-at-a-specific-table-r/79579473#79579473
- Question author: Dóra Botos

### Answer Markdown

In html2pdf.js, there is no native support for this. You have to manually calculate where the headers should go and insert them at the appropriate places in the table.

If you're working with a table, you can estimate when a page is filled by measuring the height of the table rows. Once a page is full, you can assume it's time for a new page and insert a new header accordingly. At that point, you can inject extra rows into the table that act as fake headers.

Something like this:

```js
function injectHeadersToTable() {
  document.querySelectorAll(".pdf-header-clone").forEach((el) => el.remove());

  const headerTemplate = document.querySelector(".header-content");
  const tableRows = document.querySelectorAll(".your-table tr");

  // This depends on you what the maximum height is
  // This value should be fixed, so you can define it
  // I suggest subtracting the known height of the header from maxHeight in advance, so you won’t have to account for it in the next forEach loop
  const headerHeight = 60;
  const maxHeightPerPage = 1000 - headerHeight;

  let cumulativeHeight = 0;

  tableRows.forEach((row, i) => {
    cumulativeHeight += row.offsetHeight;

    // The next row would make the height too large, so a new page begins
    if (cumulativeHeight >= maxHeightPerPage) {
      cumulativeHeight = row.offsetHeight; // The current row will go on the new page, so we keep the total height as the height of one row plus the header

      // Inject page break manually
      const breakEl = document.createElement("div");
      breakEl.classList.add("html2pdf__page-break");
      row.parentNode.insertBefore(breakEl, row);

      // Inject header manually
      const clone = headerTemplate.cloneNode(true);
      clone.classList.add("pdf-header-clone");
      row.parentNode.insertBefore(clone, row);
    }
  });
}
```
