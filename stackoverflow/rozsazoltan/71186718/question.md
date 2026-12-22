# Stack Overflow Question 71186718

- Question ID: 71186718
- Title: Force Tailwind to include some classes in build phase
- URL: https://stackoverflow.com/questions/71186718/force-tailwind-to-include-some-classes-in-build-phase
- Question author: Gabriele Muscas
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

in my Angular project, I recently moved a menu from a typescript variable to a dynamically loaded json from backend.

Some Tailwind classes were used only in this menu so now at build time Tailwind doesn't know that it has to include styles for those classes.

Is it possible to force Tailwind to always include some classes? For example by working on the tailwind.config.js file.

As workaround, actually I've included this row in my index.html (but i don't like the errors from eslint):

    <!--<span class="hidden bg-green-400 bg-pink-400"></span>-->
