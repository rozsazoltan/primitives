# Stack Overflow Question 79427189

- Question ID: 79427189
- Title: How to center the last row in grid layout, when the number of elements and number of columns are opposite in parities?
- URL: https://stackoverflow.com/questions/79427189/how-to-center-the-last-row-in-grid-layout-when-the-number-of-elements-and-numbe
- Question author: jpesa
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to make a list of circles responsive. In small screen, I want them each to be place in a 2-column grid.  But the problem is, if number of elements and number of columns are opposite in parities, in my case, I had 5 circles, then there will be one circle left. This circle will be placed on a cell to the left of the last row of the grid,. But what I want is to make it center. I tried to use col-span-full, but it'll make that circle bigger. Is there any way I can archive this. Here's my code 

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .circle {
      @apply w-full aspect-square rounded-full bg-blue-600 lg:col-span-1;
    }
    </style>

    <body class="p-4">
      <div class="border-[1px] border-red flex justify-center items-center">
        <div class="grid grid-cols-2 w-full lg:grid-cols-5 gap-4 place-content-center">
          <div class="circle"></div> 
          <div class="circle"></div>        
          <div class="circle"></div> 
          <div class="circle"></div> 
          <div class="circle"></div>
        </div>
      </div>
    </body>

<!-- end snippet -->

                                              
