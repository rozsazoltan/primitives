# Stack Overflow Question 78361909

- Question ID: 78361909
- Title: Responsiveness with tailwind and resolution
- URL: https://stackoverflow.com/questions/78361909/responsiveness-with-tailwind-and-resolution
- Question author: taha maatof
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

In a simple test with Tailwind, on a screen recommended at 1920x1080 resolution with a scale of 150% (default by Windows), the text is displaying as yellow instead of green.

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="lg:text-yellow-400 xl:text-red-400 2xl:text-green-400">
      <p>Text</p>
    </div>

<!-- end snippet -->

Why does `lg:text-yellow-400` take precedence over `2xl:text-green-400`? After all, the resolution is originally 1920x1080, which falls above the 2xl range.
