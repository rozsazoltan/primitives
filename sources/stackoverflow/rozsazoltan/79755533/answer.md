# Stack Overflow Question 79755533 — Answers

- Question ID: 79755533
- Question title: Two columns of unequal height how to make the shorter column sticky at its end
- Question URL: https://stackoverflow.com/questions/79755533/two-columns-of-unequal-height-how-to-make-the-shorter-column-sticky-at-its-end
- Question author: Angelo Orate
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79755541
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79755533/two-columns-of-unequal-height-how-to-make-the-shorter-column-sticky-at-its-end/79755541#79755541
- Question author: Angelo Orate

### Answer Markdown

So the sidebar should always remain fully visible. There are many ways to achieve this; the key is to place another element inside the `<aside>` that allows you to apply this behavior.

* https://play.tailwindcss.com/TCYrBqJHhv

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="flex flex-row">
      <!-- Main scrollable content -->
      <main class="flex-2 flex flex-col bg-blue-100 p-3">
        <div class="h-96 flex items-center justify-center border-b">Post 1</div>
        <div class="h-96 flex items-center justify-center border-b">Post 2</div>
        <div class="h-96 flex items-center justify-center border-b">Post 3</div>
        <div class="h-96 flex items-center justify-center border-b">Post 4</div>
        <div class="h-96 flex items-center justify-center border-b">Post 5</div>
      </main>

      <!-- Sidebar -->
      <aside class="flex-1 bg-green-100">
        <div class="sticky top-0 flex flex-col justify-end p-3">
          <div class="h-80 flex items-center justify-center border-b">side 1</div>
          <div class="h-80 flex items-center justify-center border-b">side 2</div>
          <div class="h-80 flex items-center justify-center border-b">side 3</div>
          <div class="h-80 flex items-center justify-center border-b">last side</div>
        </div>
      </aside>
    </div>

<!-- end snippet -->

You could perhaps also do something like not touching the sidebar by default, but when reaching the last element, you pin that last element to the top with sticky; though this still isn't exactly what you'd like.

* https://play.tailwindcss.com/xTLycrgYnm

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <div class="flex flex-row">
      <!-- Main scrollable content -->
      <main class="flex-2 flex flex-col bg-blue-100 p-3">
        <div class="h-96 flex items-center justify-center border-b">Post 1</div>
        <div class="h-96 flex items-center justify-center border-b">Post 2</div>
        <div class="h-96 flex items-center justify-center border-b">Post 3</div>
        <div class="h-96 flex items-center justify-center border-b">Post 4</div>
        <div class="h-96 flex items-center justify-center border-b">Post 5</div>
      </main>

      <!-- Sidebar -->
      <aside class="flex-1 bg-green-100 flex flex-col p-3">
        <div class="h-80 flex items-center justify-center border-b">side 1</div>
        <div class="h-80 flex items-center justify-center border-b">side 2</div>
        <div class="h-80 flex items-center justify-center border-b">side 3</div>
        <div class="sticky top-0 h-80 flex items-center justify-center border-b">last side</div>
      </aside>
    </div>

<!-- end snippet -->

In order for the last side to remain sticky dynamically but still align to its parent's bottom-0, I think the use of JavaScript is indispensable.
