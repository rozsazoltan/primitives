# Stack Overflow Question 79510010

- Question ID: 79510010
- Title: Text won't go back to line html css
- URL: https://stackoverflow.com/questions/79510010/text-wont-go-back-to-line-html-css
- Question author: Nora
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I want my text to go back to line when it goes outside the box but just can't find how to.

Right now it goes back to line only when it would be outside the screen, not the box I want to put it in.

I know it's a lot of CSS for what I'm trying to do, but I'm trying to show what I've done until now.

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    h6 {
      color: #89CFF0;
      font-size: x-large;
      text-align: center;
      margin-top: 100px;
      padding-top: 50px;
      padding-bottom: 50px;
      background-color: white;
      border: 5px solid white;
      border-radius: 10px;
      box-sizing: content-box;
      overflow-wrap: normal;
      width: 80vw;
    }

    .h6Box {
      width: 80vw;
      overflow: hide; 
      position: block; 
      margin: 0 auto;
      box-sizing: content-box;
      overflow-wrap: normal;
    }

<!-- language: lang-html -->

    <div class="h6Box">
      <h6 style="text-align: left; padding-left: 2vw;">
        text here
      </h6>
    </div>

    <div class="h6Box">
      <h6 style="text-align: left; padding-left: 2vw;">
        text here
      </h6>
    </div> 


<!-- end snippet -->
