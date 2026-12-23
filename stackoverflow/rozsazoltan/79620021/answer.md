# Stack Overflow Question 79620021 — Answers

- Question ID: 79620021
- Question title: How to select div children from parent and add border bottom using tailwind
- Question URL: https://stackoverflow.com/questions/79620021/how-to-select-div-children-from-parent-and-add-border-bottom-using-tailwind
- Question author: robskrob
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79620076
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79620021/how-to-select-div-children-from-parent-and-add-border-bottom-using-tailwind/79620076#79620076
- Question author: robskrob

### Answer Markdown

Why are you using `[&>div]:border-1` if you only want a bottom border? Without specifying a direction, it applies a border on all sides. Use `[&>div]:border-b-1` to set only the bottom border to 1.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      p-10
      [&>div]:border-b-1 [&>div]:border-red-500
    ">
      <div role="group">test 1</div>
      <div role="group">test 2</div>  
      <div role="group">test 3</div>
    </div>

<!-- end snippet -->

Select only `div[role="group"]` with `[&>div[role='group']]` custom variant:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="
      p-10
      [&>div[role='group']]:border-b-1 [&>div[role='group']]:border-red-500
    ">
      <div role="group">test 1</div>
      <div role="group">test 2</div>  
      <div role="group">test 3</div>
    </div>

<!-- end snippet -->
