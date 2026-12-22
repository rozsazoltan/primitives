# Stack Overflow Question 79777934

- Question ID: 79777934
- Title: "`@source` paths must be quoted" is the error message I get when I try to use `@source inline` safelist
- URL: https://stackoverflow.com/questions/79777934/source-paths-must-be-quoted-is-the-error-message-i-get-when-i-try-to-use
- Question author: rozsazoltan
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using TailwindCSS v4.0.x, and `@source inline` safelist doesn't work with either the CLI, PostCSS, or even the Vite plugin:
* https://tailwindcss.com/docs/detecting-classes-in-source-files#safelisting-with-ranges
```css
@import "tailwindcss";
@source inline("{hover:,}bg-red-{50,{100..900..100},950}");
```

With all three plugins, I get the following error message:

> [@tailwindcss/vite:generate:build] '@source' paths must be quoted

It doesn't work even with the example from the documentation. What is the correct solution?

Reproduction:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.0"></script>
    <style type="text/tailwindcss">
    @source inline("{hover:,}bg-red-{50,{100..900..100},950}");
    </style>

    <div class="text-3xl bg-red-100 hover:bg-red-900">
      Hello World
    </div>

<!-- end snippet -->

Although the browser plugin doesn't give a specific error message in the console, it's clear that the classes aren't being applied - neither `text-3xl` nor the `bg-red-50` or `hover:bg-red-900` added to the safelist.
