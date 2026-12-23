# Stack Overflow Question 79620021

- Question ID: 79620021
- Title: How to select div children from parent and add border bottom using tailwind
- URL: https://stackoverflow.com/questions/79620021/how-to-select-div-children-from-parent-and-add-border-bottom-using-tailwind
- Question author: robskrob
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

With tailwind, how can I apply border-bottom styling to the child div elements from the parent? Here is my [codepen][1]

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="p-10">
      <div role="group">test 1</div>
      <div role="group">test 1</div>  
      <div role="group">test 1</div>
    </div>

<!-- end snippet -->

I have tried the following options:

**Option 1**

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="p-10 [role='group']:border-b [role='group']:border-red-500 [role='group']:border-1">
      <div role="group">test 1</div>
      <div role="group">test 2</div>  
      <div role="group">test 3</div>
    </div>

<!-- end snippet -->

**Option 2**

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="p-10 [div[role='group']]:border-b [div[role='group']]:border-red-500 [div[role='group']]:border-1">
      <div role="group">test 1</div>
      <div role="group">test 2</div>  
      <div role="group">test 3</div>
    </div>

<!-- end snippet -->

**Option 3**

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="p-10 [&>div]:border-b [&>div]:border-red-500 [&>div]:border-1">
      <div role="group">test 1</div>
      <div role="group">test 2</div>  
      <div role="group">test 3</div>
    </div>

<!-- end snippet -->


  [1]: https://codepen.io/robertjewell/pen/vEEvwpP
