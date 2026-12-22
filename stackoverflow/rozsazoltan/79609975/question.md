# Stack Overflow Question 79609975

- Question ID: 79609975
- Title: box-shadow on safari vs chrome (using TailwindCSS v3's ring class)
- URL: https://stackoverflow.com/questions/79609975/box-shadow-on-safari-vs-chrome-using-tailwindcss-v3s-ring-class
- Question author: eskimo
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

What you can see below is something that I noticed recently and I expect this to be due to a recent update of Safari, because I never noticed it before.

I have a modal that has the classes `ring-8 ring-white/30` applied to it, which apply a CSS `box-shadow`. On Chrome the radius of the ring renders correctly, but on Safari it looks like it uses the same radius as the modal, making it look ugly. The pictures below clearly show the difference:

|**Chrome box-shadow render (correct)**|**Safari box-shadow render (ugly)**|
|---|---|
|[![Chrome box-shadow render][1]][1]|[![Safari box-shadow render][2]][2]|

The full classlist of the model below (not sure if relevant, but for completeness). Note that there is `ring-1 ring-gray-950/5` and dark mode classes, but I overwrite these by setting:

```css
.fi-modal-window {
  @apply sm:ring-8 sm:ring-white/30 !important;
}
```

Which works as expected. Same classes, just a different size and color for the ring.


Full classlist:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>
    <style type="text/tailwindcss">
    body {
      @apply bg-stone-300;
    }
    .fi-modal-window {
      @apply sm:ring-8 sm:ring-white/30 !important;
    }
    </style>

    <div class="
      fi-modal-window
      relative w-full max-w-xl bg-white dark:bg-gray-900
      flex flex-col row-start-2 mx-auto
      rounded-xl cursor-default pointer-events-auto
      shadow-xl ring-1 ring-gray-950/5 dark:ring-white/10 
    ">...</div>

<!-- end snippet -->


  [1]: https://i.sstatic.net/MNl8Q7pB.png
  [2]: https://i.sstatic.net/2YkkhwM6.png
