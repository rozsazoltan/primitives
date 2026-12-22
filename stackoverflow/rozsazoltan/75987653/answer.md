# Stack Overflow Question 75987653 — Answers

- Question ID: 75987653
- Question title: Create a grid under a flex box
- Question URL: https://stackoverflow.com/questions/75987653/create-a-grid-under-a-flex-box
- Question author: user16956594
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 75996705
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/75987653/create-a-grid-under-a-flex-box/75996705#75996705
- Question author: user16956594

### Answer Markdown

**1.)** Your problem could be solved by creating a `container` class. You should set this class to use `flex` display and position it in `column` direction as follows:

```css
.container {
  display: flex;
  flex-direction: column;
}
```

With this class applied to the div, all of your components will be stacked on top of each other. This way, your first component can be a div with three images and also set to use flex display. The second component can be a grid. The third component can be a list. And so on...

**2.)** Also, you forgot to set your `grid-container2` class to use `flex` display and position it in `row` direction by default.
```css
.grid-container2 {
  display: flex;
  flex-direction: row;
}
```

**3.)** And in your `grid-container3` class, you set the **default column width to 1**, which means that even above 800px viewport width, **only one column will be displayed**. To **fix** this, you should adjust the **default column width to be greater than 1**, or use a media query to modify the number of columns displayed on larger screens.
```css
.grid-container3 {
  display: grid;

  /* Can use it... */
  /* grid-template-columns: 1fr 1fr 1fr; */
  /* Or more professionally: */
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

  gap: 20px;
}

@media (max-width: 800px) {
  .grid-container3 {
    grid-template-columns: 1fr;
  }
}
```

**4.)** To prevent images from overflowing out of the flex element, you can use `max-width: 100%` styling with `height: auto`.
```css
.image1,
.image2,
.image3 {
  height: auto;
  max-width: 100%;
}
```

**5.)** Don't forget to add the `meta` tag that enables responsiveness from `<head>`:
```html
<meta content="width=device-width, initial-scale=1" name="viewport" />
```


Based on your example:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    /* added */

    .container {
      display: flex;
      flex-direction: column;
    }

    .grid-container2 {
      display: flex;
      flex-direction: row;
    }


    /* original */

    .image1,
    .image2,
    .image3 {
      height: auto; /* edited */
      max-width: 100%; /* added */
      margin: 4rem 0 0 0;
    }

    .image {
      width: auto;
      height: auto;
    }

    @media (max-width: 800px) {
      .grid-container2 {
        flex-direction: column;
      }
    }

    .text {
      font-family: Merge;
      font-size: large;
    }

    .link {
      font-family: Merge;
      font-size: small;
      color: black;
    }

    .grid-container3 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); /* edited */
      gap: 20px;
    }

    /* added */

    @media (max-width: 800px) {
      .grid-container3 {
        grid-template-columns: 1fr;
      }
    }

<!-- language: lang-html -->

    <!-- in head -->
    <meta content="width=device-width, initial-scale=1" name="viewport" />

    <!-- in body -->
    <div class="container">
      <!-- your code implement to main container -->
      <div class="grid-container2">
        <div class="image1">
          <img class="image" src="https://via.placeholder.com/150" alt="Customer - Make a service request">
          <div class="text">Make a service request</div>
          <a class="link" href="">Sign up as a customer</a>
        </div>
        <div class="image2">
          <img class="image" src="https://via.placeholder.com/150" alt="Contractor - Decide on jobs">
          <div class="text">Decide what orders you want to fulfill</div>
          <a class="link" href="">Decide which job suits you best</a>
        </div>
        <div class="image3">
          <img class="image" src="https://via.placeholder.com/150" alt="Contractor or Business - Create account">
          <div class="text">Orders completed by professionals</div>
          <a class="link" href="">Sign up as a business or contractor</a>
        </div>
      </div>

      <div class="grid-container3">
        <div class="col1"> 1 </div>
        <div class="col2"> 2 </div>
        <div class="col3"> 3 </div>
      </div>
    </div>

<!-- end snippet -->
