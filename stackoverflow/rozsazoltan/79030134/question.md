# Stack Overflow Question 79030134

- Question ID: 79030134
- Title: Prevent shadow from being clipped when using overflow-y-auto
- URL: https://stackoverflow.com/questions/79030134/prevent-shadow-from-being-clipped-when-using-overflow-y-auto
- Question author: wyc
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm using `overflow-y-auto` here so that I can scroll when there are too many items and the browser shrinks vertically:

<!-- begin snippet: js hide: false console: false babel: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com/3.4.5"></script>

    <div class="border-border flex max-h-[calc(100vh-7.5rem)] w-full flex-col items-start justify-start gap-0 overflow-y-auto rounded border p-3 md:max-w-64 md:border-none md:p-0">
      <span>Item 1</span>
      <span>Item 2</span>
      <button class="border-border ring-foreground text-foreground bg-secondary hover:shadow-dark flex h-10 w-full items-center justify-center gap-2 text-nowrap rounded border px-4 py-2 text-sm font-medium shadow ring-offset-2 focus:outline-none focus-visible:ring-2 md:w-auto">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="tabler-icon tabler-icon-folder-plus h-4 w-4 shrink-0">
          <path d="M12 19h-7a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v3.5"></path>
          <path d="M16 19h6"></path>
          <path d="M19 16v6"></path></svg
        >Create category
      </button>
    </div>

<!-- end snippet -->

This is clipping the shadow of the button:

[![enter image description here][1]][1]

[Tailwind Playground][2]

What's the best way to prevent this?


  [1]: https://i.sstatic.net/AJuBjqi8.png
  [2]: https://play.tailwindcss.com/WM6Nj2ee04
