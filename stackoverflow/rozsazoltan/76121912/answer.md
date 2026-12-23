# Stack Overflow Question 76121912 — Answers

- Question ID: 76121912
- Question title: Trying to show "..." after 110 characters using css
- Question URL: https://stackoverflow.com/questions/76121912/trying-to-show-after-110-characters-using-css
- Question author: see
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76122089
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76121912/trying-to-show-after-110-characters-using-css/76122089#76122089
- Question author: see

### Answer Markdown

**In CSS, you don't have the possibility to display the "..." character after the 110th character.**

However, the following options are available:

1.) **You can determine on which line the "..." should appear.** (maybe optional with css)
```css
.product-preview-description {
  overflow: hidden; /* if want ..., then text too long */
  text-overflow: ellipsis; /* if want ..., then text too long */
  display: -webkit-box; /* if want ..., in last row */
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2; /* as many lines as you need */
}
```

Or...<br>
2.) You can add the "..." character before the overflow of a text without line breaks at the end of a box, if the text doesn't fit the full width of the box.
```css
.course-preview-header {
  max-width: 100%; /* 100% or any value */
  overflow: hidden; /* if want ..., then text too long */
  text-overflow: ellipsis; /* if you want ..., then text too long */
  white-space: nowrap; /* if you need one line, disable row break */
}
```

<br><hr>

Fixed 110 characters is not a great solution since the number of lines in the description could vary, which is not ideal if you are displaying multiple descriptions in a grid-like layout. It's better to consistently limit the number of displayed lines to a predefined value.

**If you still insist on using 110 characters, you can truncate the text using Java, Python, PHP, JavaScript, or any other language you are using.**

Example with JavaScript:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-js -->

    // ~ 200 charachters
    const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sit amet risus velit. Sed euismod lacus nec mauris pellentesque, sed blandit dui congue. Donec blandit, nisi ut tempor interdum, ex mauris mattis odio, vel commodo elit nulla eu enim. Vivamus sit amet risus vel felis semper vulputate. Sed finibus dolor sapien, nec ullamcorper metus dignissim ac. Aliquam sed dapibus neque, id posuere eros. Nullam dignissim lorem id neque accumsan convallis. Etiam molestie erat felis, quis venenatis risus blandit eu. Sed eget eros sit amet augue rutrum dapibus. Sed eleifend lectus non metus consectetur bibendum. Praesent ut risus nec mauris lacinia porttitor. Maecenas ut pulvinar ante. Praesent vel magna eget nisl placerat vehicula.";

    // 110 charachters from text
    console.log(text.slice(0, 110));

<!-- end snippet -->
