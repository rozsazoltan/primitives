# Stack Overflow Question 79598119

- Question ID: 79598119
- Title: @import must precede all other statements (besides @charset or empty @layer)
- URL: https://stackoverflow.com/questions/79598119/import-must-precede-all-other-statements-besides-charset-or-empty-layer
- Question author: Micah Nyakango
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am working on a web app and am getting the error: 

     [vite:css][postcss] @import must precede all other statements (besides @charset or empty @layer)       
    188|    }
    189|  }
    190|  @import url('https://fonts.googleapis.com/css2?family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap');
       |  
    191|  @layer base {
    192|    html {

I have double checked my CSS, all the `@import` are at the top,  
How can I solve this
[![enter image description here][1]][1]


  [1]: https://i.sstatic.net/2fiNSAtM.png
