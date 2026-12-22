# Stack Overflow Question 79064518

- Question ID: 79064518
- Title: How to make responsive percentage div with fluid-tailwind
- URL: https://stackoverflow.com/questions/79064518/how-to-make-responsive-percentage-div-with-fluid-tailwind
- Question author: naticap
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I use TailwindCSS and [fluid-tailwind][1] plugin. I'm facing situation to make div responsive:

    <div class="flex">
      <div class="w-1/2">A</div>
      <div class="w-1/2">B</div>
    </div>

and my question is. How to make it responsive in small screen using fluid-tailwind instead of manually using TailwindCSS class? 

I want it displayed as `w-2/2` in small screen

I already use this following CSS class selector, but not work:

    ~w-2/2/1/2

    ~w-[2/2]/[1/2]

    ~sm/md:~w-2/2/1/2


  [1]: https://fluid.tw/
