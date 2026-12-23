# Stack Overflow Question 68527235

- Question ID: 68527235
- Title: Add both !important & selector strategy for tailwind configuration
- URL: https://stackoverflow.com/questions/68527235/add-both-important-selector-strategy-for-tailwind-configuration
- Question author: jithu reddy
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

[![enter image description here][1]][1]

I have got the CMS application with bootstrap, and embedding react application with tailwind css into it.
There are clashes with both css framework util classes.

I enabled `!important` via tailwind configuration then have the below issue, Also tried with selector strategy via config as important: `.tailwind-app`, but still bootstrap !important rules override. I need to increase the specificity and add add !important to tailwind classes so that application will work without affected.

I don't want to use pre-fixing styles for tailwind because, there are some components loaded from my component library, in which I don't want to make changes
https://github.com/tailwindlabs/tailwindcss/discussions/5080


  [1]: https://i.sstatic.net/87T7e.png
