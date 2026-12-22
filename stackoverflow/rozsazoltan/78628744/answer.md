# Stack Overflow Question 78628744 — Answers

- Question ID: 78628744
- Question title: Creating a specific gradient in css that has transparency
- Question URL: https://stackoverflow.com/questions/78628744/creating-a-specific-gradient-in-css-that-has-transparency
- Question author: Someone
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78628767
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78628744/creating-a-specific-gradient-in-css-that-has-transparency/78628767#78628767
- Question author: Someone

### Answer Markdown

### `radial-gradient()` settings

The order must be followed, but it's not mandatory to specify every parameter. Therefore, I marked the default values in bold in the list.

- shape: **`circle`** | `elipse`
- size:
   - `closest-side` | `farthest-side` | `closest-corner` | **`farthest-corner`**
   - or can use unique values with `{width} {height}`
- position: `at {x} {y}` | **`at 50% 50%`**

It seems like you primarily want to create a circle centered in the middle, so using the `circle` shape and the `at 50% 50%` position might be appropriate, as I've incorporated into my examples.

Depending on the `size` value, you'll need to set the colors accordingly.

In the case of radial gradients, the **default size value is `farthest-corner`**.

Therefore, it will stretch the size to the `farthest-corner`, thus unfortunately causing the coloring to touch the edge of the div in every case. If you stick with this, as shown in my first example, I've also indicated that applying the final color earlier should prevent this.

Perhaps a better solution is my second and third examples, where I aligned the size to the side instead of the corner, allowing the coloring to extend to the shortest or longest side of the container.

### With `circle` shape

Just leave a little space for the radial gradient, so it doesn't end at 100%, but sooner.

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    body {
      background-color: rgb(20, 7, 39);
    }

    .circle {
      width: 300px;
      height: 300px;
      background: radial-gradient(
        circle at 50% 50%,           /* [shape: circle | elipse] [size: closest-side | farthest-side] [position: at {x} {y}] -> not all required */
        rgba(118, 60, 172, 1.00) 0%,
        rgba(50, 15, 133, 0) 70%     /* or just use transparent 70% */
      );
    }

<!-- language: lang-html -->

    <div class="circle"></div>

<!-- end snippet -->

### With `closest-side` size

> The gradient's ending shape meets the side of the box closest to its center (for circles) or meets both the vertical and horizontal sides closest to the center (for ellipses).

In this case, it can remain at the original 100%.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    body {
      background-color: rgb(20, 7, 39);
    }

    .circle {
      width: 300px;
      height: 300px;
      background: radial-gradient(
        circle closest-side at 50% 50%, /* [shape: circle | elipse] [size: closest-side | farthest-side] [position: at {x} {y}] -> not all required */
        rgba(118, 60, 172, 1.00) 0%,
        rgba(50, 15, 133, 0) 100%       /* or just use transparent 100% */
      );
    }

<!-- language: lang-html -->

    <div class="circle"></div>

<!-- end snippet -->

### With `farthest-side` size

> **Similar to `closest-side`**, except the ending shape is sized to meet the side of the box farthest from its center (or vertical and horizontal sides).

<!-- begin snippet: js hide: true console: true babel: false -->

<!-- language: lang-css -->

    body {
      background-color: rgb(20, 7, 39);
    }

    .circle {
      width: 300px;
      height: 300px;
      background: radial-gradient(
        circle farthest-side at 50% 50%, /* [shape: circle | elipse] [size: closest-side | farthest-side] [position: at {x} {y}] -> not all required */
        rgba(118, 60, 172, 1.00) 0%,
        rgba(50, 15, 133, 0) 100%        /* or just use transparent 100% */
      );
    }

<!-- language: lang-html -->

    <div class="circle"></div>

<!-- end snippet -->

### Use multiple (stacked) `radial-gradient()`

I created two separate radial-gradients with the two colors provided in your code, so the result may resemble the original color more closely.

There's no need to add transparency to it, as we are transitioning both colors towards completely transparent. Therefore, gradually both colors will become transparent. Additionally, I set the background color to a lilac similar to yours, because due to transparency, the background color of the body also influences the result

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    body {
      background-color: rgb(20, 7, 39);
    }

    .circle {
      width: 300px;
      height: 300px;
      background:
        radial-gradient(
          closest-side,
          rgb(118, 60, 172),
          transparent
        ),
        radial-gradient(
          closest-side,
          rgb(50, 15, 133),
          transparent
        );
    }

<!-- language: lang-html -->

    <div class="circle"></div>

<!-- end snippet -->

### More information

- [`radial-gradient()`](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/radial-gradient) - MDN Docs
