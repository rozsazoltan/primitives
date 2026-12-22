# Stack Overflow Question 65946335

- Question ID: 65946335
- Title: How to make parent div activate styling of child div for hover and active
- URL: https://stackoverflow.com/questions/65946335/how-to-make-parent-div-activate-styling-of-child-div-for-hover-and-active
- Question author: Jakub
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I made this style for side bar navigation

[![enter image description here][1]][1]

I made a box and used transform to hide it on the left side, to get the curved border effect.

On hover, active etc

- Border button -> `bg-green-300`
- `text-green-300` for icon and text
- `font-semibold` for text only

```html
<a href="/dashboard">
    <div class="flex flex-row space-x-8 w-72 text-lg pb-3 text-gray-200"> 
        
        <div class="h-8 w-8 rounded transform -translate-x-7 hover:bg-green-300"></div>

        <div class="flex flex-row items-center space-x-8 transform -translate-x-10 -translate-y-1">
            <i class="bi bi-columns-gap hover:text-green-300 transform translate-x-1"></i>
            <h2 class="hover:font-semibold hover:text-green-300 transform translate-y-1 text-base">Dashboard</h2>
        </div>
    </div>
</a>
```

Is there something I can add to the main div to activate the hover effect in each child element at same time? 

Right now it works only when I hover over each individual element. 

  [1]: https://i.sstatic.net/YqBhX.png
