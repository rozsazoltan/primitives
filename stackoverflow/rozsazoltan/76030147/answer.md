# Stack Overflow Question 76030147 — Answers

- Question ID: 76030147
- Question title: Input box is not full width
- Question URL: https://stackoverflow.com/questions/76030147/input-box-is-not-full-width
- Question author: Boq7
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76030397
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76030147/input-box-is-not-full-width/76030397#76030397
- Question author: Boq7

### Answer Markdown

## Photo from Solution (original --> successfully)

[![flex containers][1]][1]
[Link to Example](https://codepen.io/mastersystem321/pen/zYmBOgy)

More information: [How to use "grow" in item of "flex"](https://tailwindcss.com/docs/flex-grow)

  [1]: https://i.sstatic.net/1tCzZ.png

## Code

```html
<!-- Flex Container -->
<div class="flex flex-col md:flex-row md:items-center md:justify-between">
    <!-- Flex Item List -->
  
    <!-- 1. -->
    <div class="icon">ICON</div>
  
    <!-- 2. -->
    <div class="brand">BRAND</div>
  
    <!-- 3. - fill empty places by "grow" -->
    <!-- Need one-line so we added flex class -> (Sub) Flex Container -->
    <span class="grow bg-green-200 p-4 flex">
        <!-- (Sub) Flex Item List -->

        <!-- 1. -->
        <label for="search"></label>

        <!-- 2. -->
        <div class="icon">ICON</div>

        <!-- 3. -->
        <!-- fill empty places by "grow" -->
        <input placeholder="WHY NOT FULL WIDTH FOR THIS INPUT BOX?????" class="grow" />
    </span>

    <!-- 4. -->
    <div>
      SECTION-2 --> Maybe right Section
    </div>
  </div>
</div>
```
