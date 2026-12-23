# Stack Overflow Question 76838841

- Question ID: 76838841
- Title: How do you center a label inside a div at the middle of a webpage?
- URL: https://stackoverflow.com/questions/76838841/how-do-you-center-a-label-inside-a-div-at-the-middle-of-a-webpage
- Question author: Emad Shalabi
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I've spent quite some time trying to create a calculator-esque design for my simple JavaScript counter, but I can't move the blue screen, represented by a label which displays the value, inside the counter's pink body, which is represented by a div. I want the screen at the middle of the topmost part of the counter. Instead, [I'm getting this:](https://i.sstatic.net/XhJtN.png).

In case you can't see my code for whatever reason; my CSS code for the counter_body and counter_label is as follows; 

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    #counter_label{
      text-align: center;
      margin: auto;
      height: 200px;
      width: 300px;
      font-family: "Comic Sans MS";
      background-color: aqua;
      padding-left: 15%;
      padding-right: 15%;
    }


    #counter_body{
      color: red;
      border: 1px solid rgb(255, 0, 136);
      border-radius: 5%;
      padding-top: 20%;
      padding-left: 15%;
      padding-right: 15%;
      background: rgb(183, 154, 159);
      height: 200px;
      width: 300px;
      margin: auto;
    }

<!-- language: lang-html -->

    <label id = "counter_label">0</label>

    <div id="counter_body">
      <button type="button" id="increase">Increase</button>
      <button type="button" id="decrease">Decrease</button>
      <button type="button" id="reset">Reset</button>
      <button type="submit" id="submit">Submit</button>
    </div>

    <p id="counter_output"></p>

<!-- end snippet -->

I've tried everything I can think of, being an absolute newbie coder, but I can't push the blue label into place. Some help would be much appreciated.
