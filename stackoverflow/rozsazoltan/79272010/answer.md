# Stack Overflow Question 79272010 — Answers

- Question ID: 79272010
- Question title: How to ignore the scrollbar width when set an element's width?
- Question URL: https://stackoverflow.com/questions/79272010/how-to-ignore-the-scrollbar-width-when-set-an-elements-width
- Question author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79272231
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79272010/how-to-ignore-the-scrollbar-width-when-set-an-elements-width/79272231#79272231
- Question author: rozsazoltan

### Answer Markdown

[@TemaniAfif recommended](https://stackoverflow.com/q/79272010/15167500#comment139786728_79272010) a setting added in 2021 to my attention: [`scrollbar-gutter`](https://developer.mozilla.org/en-US/docs/Web/CSS/scrollbar-gutter). This setting is already supported by most browsers, and it may soon be permanently included in Safari (currently, it is available as an experimental feature).

* [Make scroll bar take no space / prevent layout shift](https://stackoverflow.com/a/69966304/15167500) - StackOverflow

By using this property, we can ensure that the browser always reserves space for the scrollbar next to a given element, so the calculation mentioned in the question - at least in my case - becomes unnecessary, since the content will no longer jump 10-12px depending on whether the scrollbar is present or not.

My question didn't necessarily expect this solution, but it solved my problem. I have a component where I know the `width` (although it still includes the scrollbar-width) is fixed and won't jump. This makes calculations easier, as from now on, I'll be able to work with a "fixed" width without a scrollbar.

[![solution with scrollbar-gutter][1]][1]

The image illustrates that with the appearance and disappearance of the scrollbar, the position of the content does not change.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    document.querySelector('button').addEventListener('click', function() {
      const divs = document.querySelectorAll('div');
      divs.forEach(div => {
        const fullText = 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.';
        const shortText = 'Lorem Ipsum is simply dummy text';

        // Toggle the text content
        div.innerHTML = div.innerText === fullText ? shortText : fullText;
      });
    });

<!-- language: lang-css -->

    div {
      width: 100px;
      height: 100px;
      overflow: auto;
      text-align: right;
      background: #ddd;
      margin: 1rem 0;
    }

    div.solution {
      overflow: auto;
      scrollbar-gutter: stable;
    }

<!-- language: lang-html -->

    Original

    <div>
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </div>

    Expected

    <div class="solution">
      Lorem Ipsum is simply dummy text of the printing and typesetting industry.
    </div>

    <button>Toggle Text</button>

<!-- end snippet -->

  [1]: https://i.sstatic.net/7oUa3pke.png
