# Stack Overflow Question 76030147

- Question ID: 76030147
- Title: Input box is not full width
- URL: https://stackoverflow.com/questions/76030147/input-box-is-not-full-width
- Question author: Boq7
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I cannot understand why my input box does not take full width.

I use tailwind css.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-html -->

    <div class="flex flex-col md:flex-row md:items-center md:justify-between">
      <div class="flex flex-row items-center">
        <div class="icon">ICON</div>
        <div class="brand">BRAND</div>
      </div>
      <div class="flex grow">
        <span class="relative flex w-full items-center bg-green-200 p-4">
          <label for="search"></label>
          <div class="icon absolute">ICON</div>
          <input placeholder="WHY NOT FULL WIDTH FOR THIS INPUT BOX?????" class=""
        /></span>
      </div>
      <div class="flex flex-row">SECTION-2</div>
    </div>

<!-- end snippet -->

If I replace the `input` element with a `div` for example then it is all correct, that `div` takes full width. But for some reason the `input` element does not. Why?
