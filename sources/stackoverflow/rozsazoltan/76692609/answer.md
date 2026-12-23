# Stack Overflow Question 76692609 — Answers

- Question ID: 76692609
- Question title: CSS right prop not working when position: sticky
- Question URL: https://stackoverflow.com/questions/76692609/css-right-prop-not-working-when-position-sticky
- Question author: powerfulH
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 76692800
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/76692609/css-right-prop-not-working-when-position-sticky/76692800#76692800
- Question author: powerfulH

### Answer Markdown

Do not position the `button`. Create an element, for example, named `footer`, and position it at the bottom so that multiple child elements, including the `button`, can be placed in the fixed bottom bar. It is easy to align the elements within the box, and the best approach is to use [`display: flex`](https://developer.mozilla.org/en-US/docs/Web/CSS/flex), where child elements can be positioned in numerous ways. I would highlight one approach:

- [`flex-direction: row`](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction) (it will list the elements from left to right)
- [`flex-direction: row-reverse`](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-direction) (it will list the elements from right to left)

See the example below:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .container {
      padding: 20px;
    }

    .box {
      background-color: whitesmoke;
      width: 400px;
      position: relative;
      max-height: 200px;
      overflow: auto;
    }

    .box > ul > li {
      margin-bottom: 60px;
    }

    .box > .box-footer {
      /* Position fixed bottom */
      position: sticky;
      bottom: 0;
      padding: 20px;
      /* Position child elements */
      display: flex;
    }

    .box > .box-footer.right {
      flex-direction: row-reverse;
    }

<!-- language: lang-html -->

    <!-- Button on Left side -->
    <div class="container">
        <div class="box">
            <ul>
                <li>1</li>
                <li>1</li>
                <li>1</li>
            </ul>
            
            <div class="box-footer">
                <button>btn</button>
            </div>
        </div>
    </div>

    <!-- Button on Right side -->
    <div class="container">
        <div class="box">
            <ul>
                <li>1</li>
                <li>1</li>
                <li>1</li>
            </ul>
            
            <div class="box-footer right">
                <button>btn</button>
            </div>
        </div>
    </div>

<!-- end snippet -->

So, following my example, I moved your `<style>` tags into CSS classes, allowing you to achieve the same result with less code. Then, I placed your `<button>` element as a child within a `<div>`. The `<div>` is aligned at the bottom using the `.box-footer` class with a sticky position. The `<div>` itself remains 100% wide and receives some padding.

For this `<div>` with the `.box-footer` class, I specified that its children should be displayed with `flex` styles. This allows me to use all the CSS properties associated with `flex`.

By default, if you need to align the button to the left, you wouldn't need this, but it doesn't hurt to have it.

If you want to align the element to the right, there are several ways to do it. Perhaps the simplest is to tell `flex` to list the items in reverse order using `flex-direction` (which I placed in a separate class, `.right`, so that I can demonstrate both the left and right examples with the `.box-footer`).
