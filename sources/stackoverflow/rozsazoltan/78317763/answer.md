# Stack Overflow Question 78317763 — Answers

- Question ID: 78317763
- Question title: Css: Before pulse animation is not working
- Question URL: https://stackoverflow.com/questions/78317763/css-before-pulse-animation-is-not-working
- Question author: parsecer
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78317794
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78317763/css-before-pulse-animation-is-not-working/78317794#78317794
- Question author: parsecer

### Answer Markdown

The `absolute` `::before` element can only fill the entire area of the `.box` element using `inset: 0` if we set the `.box` element to `relative` positioning. The `absolute` child element will then align to the `relative` position.

The `opacity` of 0.1 is very subtle and barely noticeable, so I increased it.

The `::before` element filled the entire space, but it didn't have a `background-color`, so I set it to white.

Using `@keyframes` instead of `#keyframes` is correct. You don't need to write a class name before it.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    #container {
      background-color : orange;
      display          : flex;
      }
    .box {
      background-image  : url(https://picsum.photos/100/100);
      background-repeat : no-repeat;
      background-size   : cover;
      width             : 100px;
      height            : 100px;
      margin            : 10px;
      position          : relative; /* added */
      }
    .box::before {
      content          : '';
      position         : absolute;
      inset            : 0;
      opacity          : 0;
      background-color : #fff;                /* added */
      animation        : pulse 2.5s infinite;
      }
    @keyframes pulse {                        /* changed */
        0% { opacity : 0;   }
       50% { opacity : 0.5; }                 /* changed */
      100% { opacity : 0;   }
      }

<!-- language: lang-html -->

    <div id='container'>
      <div class='box'></div>
      <div class='box'></div>
      <div class='box'></div>
      <div class='box'></div>
    </div>

<!-- end snippet -->

### More information

- [CSS: position usage](https://developer.mozilla.org/en-US/docs/Web/CSS/position) - MDN Docs
- [More information about `absolute` & `relative` positions](https://stackoverflow.com/a/6091098/15167500) - Stack Overflow answer
- [Position `absolute` with `relative` parent element](https://stackoverflow.com/a/10487329/15167500) - Stack Overflow answer
- [CSS: `@keyframes`](https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes) - MDN Docs
