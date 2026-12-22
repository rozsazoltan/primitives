# Stack Overflow Question 9459062

- Question ID: 9459062
- Title: In which order do CSS stylesheets override?
- URL: https://stackoverflow.com/questions/9459062/in-which-order-do-css-stylesheets-override
- Question author: ian5v
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In an HTML header, I've got this:

    <head>
    <title>Title</title>
    <link href="styles.css" rel="stylesheet" type="text/css"/>
    <link href="master.css" rel="stylesheet" type="text/css"/>
</head>

`styles.css` is my page-specific sheet. `master.css` is a sheet I use on each of my projects to override browser defaults. Which of these stylesheets takes priority?
Example: first sheet contains specific

    body { margin:10px; }

And associated borders, but the second contains my resets of 

    html, body:not(input="button") {
        margin: 0px;
        padding: 0px;
        border: 0px;
    }

In essence, does the cascading element of CSS work the same in terms of stylesheet references as it does in typical CSS functions? Meaning that the last line is the one displayed?
