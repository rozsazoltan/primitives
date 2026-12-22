# Stack Overflow Question 78317763

- Question ID: 78317763
- Title: Css: Before pulse animation is not working
- URL: https://stackoverflow.com/questions/78317763/css-before-pulse-animation-is-not-working
- Question author: parsecer
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

Codepen: https://codepen.io/sabeser/pen/NWmzmaG

I have a `#container` that contains four `.box` elements. Each `.box` element has a `background-image` set:

[![enter image description here][1]][1]

I'm trying to make it so each image changes its opacity by applying `pulse` animation: However nothing is happening.

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    #container  {
      background-color: orange;
      display: flex;
    }

    .box  {
      background-image: url(https://cdn.britannica.com/16/234216-050-C66F8665/beagle-hound-dog.jpg);
      background-repeat: no-repeat;
      background-size: cover;
      width: 100px;
      height: 100px;
      margin: 10px;
    }

    .box::before  {
      content: "";
      position: absolute;
      inset: 0;
      opacity: 0;
      animation: pulse 2.5s infinite;
    }

    .box @keyframes pulse  {
      0% {
        opacity: 0;
      }
      50% {
        opacity: 0.1;
      }
      100% {
        opacity: 0;
      }
    }

<!-- language: lang-html -->

    <div id='container'>
      <div class='box'></div>
      <div class='box'></div>
      <div class='box'></div>
      <div class='box'></div>
    </div>

<!-- end snippet -->

  [1]: https://i.sstatic.net/TlDXR.png
