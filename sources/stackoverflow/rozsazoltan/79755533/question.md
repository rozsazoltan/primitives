# Stack Overflow Question 79755533

- Question ID: 79755533
- Title: Two columns of unequal height how to make the shorter column sticky at its end
- URL: https://stackoverflow.com/questions/79755533/two-columns-of-unequal-height-how-to-make-the-shorter-column-sticky-at-its-end
- Question author: Angelo Orate
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I have two columns, one with infinite scroll and one with a variable height. Both columns are taller than the screen. Like this:

```
|-----------|-------| <- screen starts here
|   col 1   | col 2 |
|           |       |
|           |       |
|           |       |
|           |       | <- screen ends here
|           |  end  |
|           |-------|
|           |
|    ...    |
```

I want to make it so that when I reach the end of `col 2`, that column sticks to the bottom and stays visible even when `col 1` is still scrolling. Also when `col 2` is shorter than the screen, it sticks at the top.

This is exactly how the twitter/x.com feed works. I tried inspecting but I can't make sense of it.

I have tried various combinations of relative/sticky but I can't seem to figure it out. Is this possible with just HTML/CSS? Maybe something with grid would be better?

Here is what I got so far:

* https://play.tailwindcss.com/0JRZlKML4V

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="flex flex-row">
      <main class="flex-2 flex flex-col bg-blue-100 p-3">
        <div class="h-96 flex flex-col items-center justify-center border-b">Post 1</div>
        <div class="h-96 flex flex-col items-center justify-center border-b">Post 2</div>
        <div class="h-96 flex flex-col items-center justify-center border-b">Post 3</div>
        <div class="h-96 flex flex-col items-center justify-center border-b">Post 4</div>
        <div class="h-96 flex flex-col items-center justify-center border-b">Post 5</div>
      </main>
      <aside class="flex-1 flex flex-col bg-green-100 p-3">
        <div class="h-80 flex items-center justify-center border-b">Side 1</div>
        <div class="h-80 flex items-center justify-center border-b">Side 2</div>
        <div class="h-80 flex items-center justify-center border-b">Side 3</div>
        <div class="h-80 flex items-center justify-center border-b">Last</div>
      </aside>
    </div>

<!-- end snippet -->
