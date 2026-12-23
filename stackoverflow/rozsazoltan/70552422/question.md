# Stack Overflow Question 70552422

- Question ID: 70552422
- Title: How to stop TailwindCSS animation after a set time
- URL: https://stackoverflow.com/questions/70552422/how-to-stop-tailwindcss-animation-after-a-set-time
- Question author: Fidel Castro
- Answer author: rozsazoltan
- Answer count: 3
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I was wondering if there is a way to stop an animation in TailwindCSS after a set time, for example, stop the bouncing after 10 seconds. I've tried everything, but I can't find a way.

I've tried using `duration-75`, but the animation won't stop.

<!-- begin snippet: js hide: false console: false babel: false babelPresetReact: false babelPresetTS: false -->

<!-- language: lang-html -->

    <script src="https://cdn.tailwindcss.com"></script>

    <div class="text-center p-10">
      <button class="px-8 py-2 mx-auto bg-green-300 animate-bounce duration-75">
        How can the bounce animation be stopped after X repetitions under Xs?
      </button>
    </div>

<!-- end snippet -->
