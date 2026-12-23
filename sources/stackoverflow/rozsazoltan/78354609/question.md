# Stack Overflow Question 78354609

- Question ID: 78354609
- Title: Using position: sticky to fix an element to the top of its parent container
- URL: https://stackoverflow.com/questions/78354609/using-position-sticky-to-fix-an-element-to-the-top-of-its-parent-container
- Question author: user11631308
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am developing a reusable component that has a banner which should be fixed to the top of its parent component. 

I am struggling to get the banner to stay fixed relative to its parent rather than fixing itself to the top of the entire app.

My basic app structure is as follows:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .header {
      display: flex;
      -webkit-box-flex: 1;
      flex-grow: 1;
      margin: 0px 25px;
      height: 64px;
      background-color: blue;
      position: fixed;
      top: 0px;
      z-index: 999;
      width: 100%;
    }

    .content {
      width: inherit;
      box-sizing: border-box;
    }

    .banner {
      position: sticky;
      top: 0px;
      width: inherit;
      z-index: 100;
      box-sizing: border-box;
      background-color: red;
      width: 100%;
    }

    .form {
      padding-top: 15px;
      padding-left: 24px;
      padding-right: 24px;
      display: flex;
      flex-flow: wrap;
      width: 100%;
      height: 1000px;
      background-color: green;
      z-index: -9;
    }

<!-- language: lang-html -->

    <div class="App">
      <div class="header"></div>
      <div class="content">
        <div class="banner">HEllo</div>
        <div class="form"></div>
      </div>
    </div>

<!-- end snippet -->

The `content` section of this is being abstracted into its own component so I can't change `top:0`

[Sandbox][1]


  [1]: https://codesandbox.io/p/sandbox/relaxed-forest-p4tdqv?file=%2Fsrc%2FApp.js
