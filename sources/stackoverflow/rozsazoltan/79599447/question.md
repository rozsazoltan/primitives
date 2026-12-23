# Stack Overflow Question 79599447

- Question ID: 79599447
- Title: How to add and use custom breakpoint TailwindCSS v4
- URL: https://stackoverflow.com/questions/79599447/how-to-add-and-use-custom-breakpoint-tailwindcss-v4
- Question author: Jeene Simon
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm trying to define a custom breakpoint in the latest version of taildwindcss. Since this version doesn't require config file anymore I've tried to define it in the @theme:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
    <style type="text/tailwindcss">
    @import "tailwindcss";

    @theme {
      /* Define breakpoints for responsive design */
      --breakpoint-xxl: 1380px;
    }
    </style>

    <div class="flex flex-col justify-center xxl:flex-row xxl:justify-start xxl:bg-red-900 gap-3">
      <h1>Hello World</h1>
    </div>

<!-- end snippet -->

But when I run it, it works for the bg color but not for the flex-direction.
