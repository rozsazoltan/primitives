# Stack Overflow Question 79629110

- Question ID: 79629110
- Title: Livewire Flux and Tailwind list items
- URL: https://stackoverflow.com/questions/79629110/livewire-flux-and-tailwind-list-items
- Question author: Hardist
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm having an issue and I think it might be with Tailwind4, I haven't really used Tailwind before. But now since I am using Livewire Flux, I have an issue with the Flux editor, or at least, with displaying the output. Here's an image of how I enter it in my editor:

[![Image 1][1]][1]

So I expect the output to be the same, but it is being displayed like so:

[![Image 2][2]][2]

The HTML looks like this:

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="text-sm text-zinc-950 dark:text-white">
      <p>Hello, this is a test:</p>
      <ol>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ol>
      <p>And this is also a test:</p>
      <ul>
        <li><p>First</p></li>
        <li><p>Second</p></li>
        <li><p>Third</p></li>
      </ul>
      <p>Does it work?</p>
    </div>


<!-- end snippet -->

So, two questions:

1. Why are the lists not being displayed properly?
2. Why are there no line breaks as expected? Or am I missing something here?

  [1]: https://i.sstatic.net/z1rS4Mm5.png
  [2]: https://i.sstatic.net/BO0jsH2z.png
