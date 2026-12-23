# Stack Overflow Question 79510010 — Answers

- Question ID: 79510010
- Question title: Text won't go back to line html css
- Question URL: https://stackoverflow.com/questions/79510010/text-wont-go-back-to-line-html-css
- Question author: Nora
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79510029
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79510010/text-wont-go-back-to-line-html-css/79510029#79510029
- Question author: Nora

### Answer Markdown

`overflow-wrap: normal;` does not force line breaks. Instead, you should use `overflow-wrap: break-word;`.

* [`overflow-wrap` CSS property](https://developer.mozilla.org/en-US/docs/Web/CSS/overflow-wrap) - MDN Docs

Note: _I simplified the example a bit. I added a background color so you can see when a word is too long and overflows the div, and when it breaks properly._

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    p {
      display: inline-block;
      margin: 0 3rem;
      width: 100px;  
      background-color: black;
      color: #89CFF0;
      word-wrap: break-word;  
      overflow-wrap: break-word;  
    }

    p.original {
      overflow-wrap: normal; 
    }

    p.new {
      overflow-wrap: break-word;  /* working */
    }

<!-- language: lang-html -->

    <p class="original">
      Most words are short & don't need to break. But Antidisestablishmentarianism is long. The width is set to min-content, with a max-width of 11em.
    </p>

    <p class="new">
      Most words are short & don't need to break. But Antidisestablishmentarianism is long. The width is set to min-content, with a max-width of 11em.
    </p>

<!-- end snippet -->
