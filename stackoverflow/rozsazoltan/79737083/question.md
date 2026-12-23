# Stack Overflow Question 79737083

- Question ID: 79737083
- Title: justify content in flex layout is not centering text
- URL: https://stackoverflow.com/questions/79737083/justify-content-in-flex-layout-is-not-centering-text
- Question author: Mwafak
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have a simple box with text inside (Image available below). I'm trying to center the text using justify-content: center, but it's not working even though there is space available. I know text-align: center will do the job, but I want to understand why justify-content isn't behaving as I'd expect.

[![Image showing the box and the text inside](https://i.sstatic.net/8Oc2qHTK.png)](https://i.sstatic.net/8Oc2qHTK.png)

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    .box {
      background-color: aquamarine;
      width: 300px;
      height: 300px;
      display: flex;
      justify-content: center;    /* doesn't center */
      /* text-align: center; */   /* this will center */
    }


<!-- language: lang-html -->

    <div class="box">
      <div class="text">Hello I'm Here lets go</div>   
    </div>

<!-- end snippet -->
