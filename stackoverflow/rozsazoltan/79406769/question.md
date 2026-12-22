# Stack Overflow Question 79406769

- Question ID: 79406769
- Title: Laravel Mix keeps compiling every second without stop with Tailwind v4
- URL: https://stackoverflow.com/questions/79406769/laravel-mix-keeps-compiling-every-second-without-stop-with-tailwind-v4
- Question author: Dalton
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

This is my first time using Tailwind v4, and as I understand it the installation has been dramatically simplified.

My typical workflow is to use PostCSS and Tailwind with Laravel Mix to compile the files.

When I run npx mix watch with Tailwind v4, it compiles constantly without waiting for changes to be made in the code. I don't know if this is due to me missing something in the setup so I have listed my files below.

webpack.mix.js:

    const mix = require("laravel-mix");

    mix
     .js("src/js/app.js", "dist/js/app.js")
     .postCss("src/css/app.pcss", "dist/css/app.css", [
       require("@tailwindcss/postcss"),
      ]);

postcss.config.mjs:

      export default {
      plugins: {
        "@tailwindcss/postcss": {},
      },
    };


My directory setup includes:

- index.html
- src/css/app.pcss
- src/js/app.js
- dist (where the compiled files go)

app.pcss:

    @import "tailwindcss";
    
    @theme {
      --color-dark-charcoal: #333;
    }

I am not sure what Laravel Mix is detecting to keep recompiling the files, so any help would be appreciated.
