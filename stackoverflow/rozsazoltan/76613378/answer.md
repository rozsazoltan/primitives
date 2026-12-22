# Stack Overflow Question 76613378 — Answers

- Question ID: 76613378
- Question title: The text in the span element and the border length of the span do not equal
- Question URL: https://stackoverflow.com/questions/76613378/the-text-in-the-span-element-and-the-border-length-of-the-span-do-not-equal
- Question author: Zachary Cui
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76614283
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76613378/the-text-in-the-span-element-and-the-border-length-of-the-span-do-not-equal/76614283#76614283
- Question author: Zachary Cui

### Answer Markdown

## Why does it work like that?

[![enter image description here][1]][1]

> **Important!**
> 
> For a better demonstration of the example, I have set the base font size to 50px!

It is noticeable that the required width of the box is set to 200px, however, with the use of `text-overflow: ellipsis;`, it cuts off enough characters for the 3 dots to fit. Nevertheless, the characters have different widths. It is worth considering a font type where the sizes of the characters are consistent.

## Solution # 1 (Better than with `text-overflow`)

Use JavaScript. Pre-determine the total number of characters you want to see... Keep that amount and add three dots at the end of the text. This way, you won't manipulate the text inside the box, and the text will perfectly match the width of the box, preventing it from overflowing the boundaries.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    const charCount = 6
    const textElements = document.querySelectorAll('.solution')

    textElements.forEach(textElement => {
      textElement.textContent = `${textElement.textContent.substring(0, charCount)}...`
    })

<!-- language: lang-css -->

    .text {
      font-size: 50px;
      max-width: 200px;
      border-bottom: 1px dotted;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
    }

    .solution {
      font-size: 50px;
      border-bottom: 1px dotted;
      display: inline-block;
    }

<!-- language: lang-html -->

    <div>
      <span class="text">dsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsl</span>
    </div>
    <div>
      <span class="solution">dsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsl</span>
    </div>

<!-- end snippet -->

## Solution # 2 (Alternative)

**-- It's quite a "home-made" solution.<br>
-- I would stick with the first one as there is no better option.**

Use `font-family: monospace;` as default or you can choose a font where each character has the same width.

> It is important to note that in monospace styles, the space occupied by the ellipsis (three dots) typically equals the space occupied by one character exactly.

If you are using a monospace style, you know the width of one character. The text box should be sized in a way that no empty space is left. For example, if one character is `19px` wide and you want to display `10 characters`, when setting a maximum width of `200px`, `19 * 10 = 190`, leaving `10px of empty space`... This is what causes the empty space in my example, even with monospace characters.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .text {
      font-size: 50px;
      max-width: 200px;
      border-bottom: 1px dotted;
      overflow: hidden;
      text-overflow: ellipsis;
      display: inline-block;
    }

    .solution {
      font-family: "Courier New", monospace;
    }

<!-- language: lang-html -->

    <div>
      <span class="text">dsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsl</span>
    </div>
    <div>
      <span class="text solution">dsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsldsagjadsl</span>
    </div>

<!-- end snippet -->

  [1]: https://i.sstatic.net/f1sIN.png
