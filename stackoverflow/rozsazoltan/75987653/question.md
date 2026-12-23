# Stack Overflow Question 75987653

- Question ID: 75987653
- Title: Create a grid under a flex box
- URL: https://stackoverflow.com/questions/75987653/create-a-grid-under-a-flex-box
- Question author: user16956594
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am currently creating a landing page for a website in which I used a flex display for one section. Below this section, I want to create a grid for another section, however the content is being display in between the "flex" content as opposed to below it and I am not sure how to fix it to make the content appear below in another section.

 

Below is the CSS and HTML of the flex box as well as the grid that I am attempting to add below:

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    .grid-container2 {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      flex-direction: row;
      justify-content: space-around;
      padding-bottom: 4rem;
    }

    .image1,
    .image2,
    .image3 {
      height: 10rem;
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
      grid-template-areas: 'col1 col2 col3';
    }

<!-- language: lang-html -->

    <div class="grid-container2">
      <div class="image1">
        <img class="image" src="images/Customer Landing Page.jpg" alt="Customer - Make a service request">
        <div class="text">Make a service request</div>
        <a class="link" href="">Sign up as a customer</a>
      </div>
      <div class="image2">
        <img class="image" src="images/Contractor Landing Page 2.jpg" alt="Contractor - Decide on jobs">
        <div class="text">Decide what orders you want to fulfill</div>
        <a class="link" href="">Decide which job suits you best</a>
      </div>
      <div class="image3">
        <img class="image" src="images/Contractor Landing Page.jpg" alt="Contractor or Business - Create account">
        <div class="text">Orders completed by professionals</div>
        <a class="link" href="">Sign up as a business or contractor</a>
      </div>
    </div>

    <div class="grid-container3">
      <div class="col1">
        1
      </div>
      <div class="col2">
        2
      </div>
      <div class="col3">
        3
      </div>
    </div>

<!-- end snippet -->


Below is what I am trying to achieve - create a grid below the three pictures where I can add the rounded rectangle and other objects/text. 
[![enter image description here][1]][1]

With the current code, the image is appearing in the flex box segment.


  [1]: https://i.sstatic.net/RKBfR.png
