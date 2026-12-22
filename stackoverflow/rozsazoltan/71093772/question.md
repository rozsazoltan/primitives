# Stack Overflow Question 71093772

- Question ID: 71093772
- Title: How to truncate text in TailwindCSS?
- URL: https://stackoverflow.com/questions/71093772/how-to-truncate-text-in-tailwindcss
- Question author: A Little Girl
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am using `truncate` in TailwindCSS to make text ellipsis if text-overflow more than one line but it does not work.

My code is below:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com/3.0.22"></script> <!-- release 2022-02-11 -->

    <div class="max-w-md mx-auto">
      <h2 class="text-xl font-bold">Label:</h2>
      <p class="truncate">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>

<!-- end snippet -->

**How can I fix It?**
