# Stack Overflow Question 79426266

- Question ID: 79426266
- Title: Using inherit as value in Tailwind v4 doesn't work
- URL: https://stackoverflow.com/questions/79426266/using-inherit-as-value-in-tailwind-v4-doesnt-work
- Question author: Chrillewoodz
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

https://play.tailwindcss.com/2VVorQvG0T?file=css

Since upgrading to Tailwind v4 where the config is CSS only I can no longer use `inherit` as a value. It creates the class but the actual value of the variable doesn't seem to work for some reason.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://unpkg.com/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @theme {
      --radius-inherit: inherit;
    }
    </style>

    <div class="w-[100px] h-[100px] bg-blue-500 rounded-3xl m-20">
      <div class="rounded-inherit bg-red-600">inherit</div>
    </div>

<!-- end snippet -->

Is this a bug in Tailwind or am I doing something wrong?
