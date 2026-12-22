# Stack Overflow Question 79394216

- Question ID: 79394216
- Title: TailwindCSS v4 Play CDN not working with jQuery
- URL: https://stackoverflow.com/questions/79394216/tailwindcss-v4-play-cdn-not-working-with-jquery
- Question author: Max Lumnar
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to use the Play CDN of TailwindCSS on a page that is using jQuery, and it gives an error. Anyone has the same issue? Maybe I am making something obviously wrong that I can't spot?

I cleaned up the code and prepared just a demo to illustrate this issue:

<!-- begin snippet: js hide: false console: true babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-js -->

    $(document).ready(function () {
      alert("Hello world");
    });

<!-- language: lang-html -->

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://unpkg.com/@tailwindcss/browser@4.0.0"></script>

<!-- end snippet -->

This page should display an alert box when loaded, but instead it gives the following error. The above code should create a page that shows an alert, but its not working, giving JS error:

> Uncaught TypeError: $(...).ready is not a function
