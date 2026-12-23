# Stack Overflow Question 76288651

- Question ID: 76288651
- Title: How can use @apply directive with TailwindCSS CDN
- URL: https://stackoverflow.com/questions/76288651/how-can-use-apply-directive-with-tailwindcss-cdn
- Question author: Chirag Bhardwaj
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I Tried to use apply directive of Tailwind CSS, but it's not working.

I expected that apply will work without `tailwind.config.js` file. Right now, I am using CDN.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-css -->

    /* styles.css */

    @tailwind base;
    @tailwind components;
    @tailwind utilities;

    @layer components {
      .btnhello{
        @apply mx-12 my-12 rounded-xl bg-yellow-400 hover:bg-yellow-500 active:bg-yellow-200 p-10;
      } 
    }

<!-- language: lang-html -->

    <!DOCTYPE html>
    <html lang="en">
    <head>    
      <script src="https://cdn.tailwindcss.com"></script>
      <link rel="stylesheet" href="styles.css">
    </head>
    <body>
      <button type = "button" class ="mx-12 my-12 rounded-xl bg-blue-400 hover:bg-yellow-500 active:bg-yellow-200 p-10">Click me</button>
      <button type="button" class = "btnhello">Click me</button>
    </body>
    </html>

<!-- end snippet -->
