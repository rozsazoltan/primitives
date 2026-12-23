# Stack Overflow Question 79700136

- Question ID: 79700136
- Title: Why doesn't the last added class override the previous property?
- URL: https://stackoverflow.com/questions/79700136/why-doesnt-the-last-added-class-override-the-previous-property
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

For example, when using TailwindCSS, I noticed that one color class could override another, and in that case, the last added class took effect.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="bg-orange-500 bg-sky-500">
      sky is stronger 
    </div>

<!-- end snippet -->

But if I add them in the opposite order, it doesn't work.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="bg-sky-500 bg-orange-500">
      why isn't orange stronger?
    </div>

<!-- end snippet -->

Why doesn't it work?
