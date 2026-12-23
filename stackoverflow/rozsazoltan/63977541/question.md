# Stack Overflow Question 63977541

- Question ID: 63977541
- Title: Descenders of letters get cropped out when using -webkit-line-clamp with reduced line-height
- URL: https://stackoverflow.com/questions/63977541/descenders-of-letters-get-cropped-out-when-using-webkit-line-clamp-with-reduced
- Question author: No stupid questions
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to limit the number of lines a title can be using `-webkit-line-clamp`. However, because the title also has a reduced `line-height` letters that have descenders ("g", "j", "p", "q", and "y") get cropped off on the bottom line. How can I fix this so the descenders of these letters do not get cropped out?

<!-- begin snippet: js hide: false console: true babel: false -->

<!-- language: lang-css -->

    p {
        width: 140px;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        word-break: break-word;
        display: -webkit-box;
        overflow: hidden;
        line-height: 1;
    }

    p.small {
        width: 100px;
        font-size: 12px;
    }

    p.large {
        font-size: 22px;
    }

<!-- language: lang-html -->

    <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.5.2/css/bootstrap.min.css" integrity="sha384-JcKb8q3iqJ61gNV9KGb8thSsNjpSL0n8PARn9HuZOnIxN0hoP+VmmDGMN5t9UJ0Z" crossorigin="anonymous">

    <p title='The "g" in this title gets cut off at the bottom'>The "g" in this title gets cut off at the bottom</p>
    <p class="large" title='The "g" in this title gets cut off at the bottom'>The "g" in this title gets cut off at the bottom</p>
    <p class="small" title='The "g" in this title gets cut off at the bottom'>The "g" in this title gets cut off at the bottom</p>

<!-- end snippet -->
