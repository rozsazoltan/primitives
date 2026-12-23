# Stack Overflow Question 79427189 — Answers

- Question ID: 79427189
- Question title: How to center the last row in grid layout, when the number of elements and number of columns are opposite in parities?
- Question URL: https://stackoverflow.com/questions/79427189/how-to-center-the-last-row-in-grid-layout-when-the-number-of-elements-and-numbe
- Question author: jpesa
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79427460
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79427189/how-to-center-the-last-row-in-grid-layout-when-the-number-of-elements-and-numbe/79427460#79427460
- Question author: jpesa

### Answer Markdown

Note: For the examples, the body and the first div inside the body are not important; these were left in by the person asking the question. Therefore, I made minimal modifications to the code and only kept the essential parts of the HTML: the container and the children.

### Solution #1: use `flex` instead of `grid`

```
flex justify-center items-center
```

In such cases, developers usually overthink the task, and a simple flex would be more than enough. If you set the children to the appropriate width within the flex, there will always be 2 columns on small screens, and you can have 5 columns from the `lg` breakpoint onward.

This was also hinted at in [the other answer](https://stackoverflow.com/a/79427288/15167500), but it seemed somewhat incomplete since it didn't finish for the lg breakpoint.

So, in the case of flex, you need to specify the element width in percentage. If you know how many columns you want, you can store that in a variable (such as `--columns`), and one element will be `100% / --columns`. You should subtract the gap value given to flex, which from TailwindCSS v4 onwards is the `--spacing` variable * gap count, meaning [`gap-4` --> `--spacing * 4`](https://tailwindcss.com/docs/gap). But the gap is distributed between the two adjacent elements, so for one element, you only need to consider half of the gap: `(--spacing * 4) / 2` --> `--spacing * 2`

```
width: calc((100% / var(--columns)) - (var(--spacing) * 4) / 2);
```

With this, using [`@variant`](https://tailwindcss.com/docs/functions-and-directives#variant-directive), I just need to modify the `--columns` variable from `2` to `5` for the `lg` breakpoint.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .circle {
      @apply aspect-square rounded-full bg-blue-600;
      
      --columns: 2;
      width: calc((100% / var(--columns)) - (var(--spacing) * 2));
      @variant lg {
        --columns: 5;
      }
    }
    </style>

    <div class="w-full flex flex-wrap gap-4 justify-center border-1">
      <div class="circle"></div> 
      <div class="circle"></div>        
      <div class="circle"></div> 
      <div class="circle"></div> 
      <div class="circle"></div>
    </div>

<!-- end snippet -->

Currently, the gap needs to be specified in two different places: for the container and for the children. You can modify this so that the gap is only specified once in the container, and then you can use the saved variable in the children.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .container {
      --gap-value: 4;
      --gap-size: calc(var(--spacing) * var(--gap-value));
      gap: var(--gap-size);
    }
    .circle {
      @apply aspect-square rounded-full bg-blue-600;
      
      --columns: 2;
      width: calc((100% / var(--columns)) - (var(--gap-size) / 2));
      @variant lg {
        --columns: 5;
      }
    }
    </style>

    <div class="container w-full flex flex-wrap justify-center border-1">
      <div class="circle"></div> 
      <div class="circle"></div>        
      <div class="circle"></div> 
      <div class="circle"></div> 
      <div class="circle"></div>
    </div>

<!-- end snippet -->

Or the separately declared .container class can be omitted if you use the [`:has` pseudo-class](https://developer.mozilla.org/en-US/docs/Web/CSS/:has), which allows you to apply styling to `.flex` elements that contain a `.circle` child element. The `:has` pseudo-class has been available in all modern browsers since December 2023.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .flex:has(.circle) {
      --gap-value: 4;
      --gap-size: calc(var(--spacing) * var(--gap-value));
      gap: var(--gap-size);
    }
    .circle {
      @apply aspect-square rounded-full bg-blue-600;
      
      --columns: 2;
      width: calc((100% / var(--columns)) - (var(--gap-size) / 2));
      @variant lg {
        --columns: 5;
      }
    }
    </style>

    <div class="w-full flex flex-wrap justify-center border-1">
      <div class="circle"></div> 
      <div class="circle"></div>        
      <div class="circle"></div> 
      <div class="circle"></div> 
      <div class="circle"></div>
    </div>

<!-- end snippet -->

### Solution #2 (just a cheat)

I'm leaving it here only because of the multitude of ideas, as there are many creative solutions to the problem.

You can achieve it with an optical illusion as well. I'm saying that the grid is initially 4 columns for you, and each round takes up 2 columns. This way, I can center the 2-column child in the 4-column grid using the `last:col-start-2` class.

Following this logic, you only need two rules to ensure that you can center the elements: container's column count should be divisible by the child's col-span, and you should container's column count at least 3 columns.

Personally, the flex solution is much more practical than this; this is really just a brainstorming idea.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    .circle {
      @apply w-full aspect-square rounded-full bg-blue-600 col-span-2 lg:col-span-1;
      @apply last:col-start-2;
    }
    </style>

    <div class="grid grid-cols-4 w-full lg:grid-cols-5 gap-4 justify-center border-1">
      <div class="circle"></div> 
      <div class="circle"></div>        
      <div class="circle"></div> 
      <div class="circle"></div> 
      <div class="circle"></div>
    </div>

<!-- end snippet -->
