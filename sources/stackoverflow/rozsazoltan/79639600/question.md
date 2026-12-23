# Stack Overflow Question 79639600

- Question ID: 79639600
- Title: Tailwind v4 spacing utilities (space-x-*, space-y-*) broken on mobile Safari but work on desktop
- URL: https://stackoverflow.com/questions/79639600/tailwind-v4-spacing-utilities-space-x-space-y-broken-on-mobile-safari-but
- Question author: user30642762
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I'm encountering an issue where `space-x` and `space-y` classes don't work on mobile devices after upgrading to Tailwind CSS v4.
Everything worked fine when I was using version 3, but after switching to v4, horizontal and vertical spacing using `space-x-*` and `space-y-*` classes no longer apply on mobile.

I tested this using:
- Mobile browser: Safari (iPhone)
- Desktop browser: Safari (macOS)

On desktop Safari, everything works fine. But on mobile Safari, there's no spacing between elements.

Why is this happening in Tailwind v4, and how can I fix it?

Here is the code I have and images on mobile, tablet, and laptop.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>

    <div class="flex space-x-4 py-20 justify-center">
      <div class="w-10 bg-red-500">01</div>
      <div class="w-10 bg-fuchsia-400">02</div>
      <div class="w-10 bg-green-400">03</div>
    <div>

<!-- end snippet -->

|Computer View|Phone View|
|---|---|
|![Computer View][1]|![Phone View][2]|


  [1]: https://i.sstatic.net/5UaxWgHO.png
  [2]: https://i.sstatic.net/8cay7kTK.jpg
